import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import { AppState } from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import type { Session } from "@supabase/supabase-js";
import { supabase } from "@/lib/supabase/client";
import { readJSON, writeJSON } from "@/lib/storage/asyncStore";
import { syncFlashcardsFromCloud } from "@/lib/flashcards/store";
import { courseOfLevelPath, type CourseId } from "@/lib/courses";
import { APP_WEBSITE } from "@/lib/appVariant";
import { startPurchaseListener } from "@/lib/applePurchases";

// Mobile equivalent of the web app's server-side getCurrentUserAndRole --
// there's no server component / cookie middleware here, so session state
// lives in a context instead, hydrated once from AsyncStorage (via the
// Supabase client's own persisted session) and kept live with
// onAuthStateChange.
type AuthState = {
  session: Session | null;
  loading: boolean;
  // The courses whose lessons and study tools are open -- mirrors the
  // website's getEntitlements(): "all" for All Access, the older plans
  // and staff; the courses picked for Focused Lessons (plus a company
  // seat's); empty without a plan. Plans are bought on the website, so
  // this reloads whenever the app comes back to the foreground.
  lessonsCourses: "all" | CourseId[];
  /** A Deep End for Schools student (the website's school mode): no Talk
   * with Luz, no purchases or plan prompts, no feedback survey. Read from
   * the session itself, so it is right offline too. */
  schoolStudent: boolean;
  /** While a company pilot is running and the seat is the only reason the
   * learner has the course: the highest level they can open. Null otherwise. */
  seatLevelCap: string | null;
  /** Whether a level is beyond the company pilot's cap (free lessons stay open). */
  levelCapped: (levelPath: string) => boolean;
  /** Reads the plan again (after an Apple purchase or restore). */
  reloadAccess: () => Promise<void>;
  signOut: () => Promise<void>;
  /** Reloads lessonsCourses now (e.g. right after the survey's free months go on). */
  refreshAccess: () => Promise<void>;
};

const AuthContext = createContext<AuthState | null>(null);

type Access = "all" | CourseId[];
/** Everything the website says about what the learner can open. */
type AccessInfo = { courses: Access; seatLevelCap: string | null; seatCourse: CourseId | null };
const NO_ACCESS: AccessInfo = { courses: [], seatLevelCap: null, seatCourse: null };

// The last plan the server confirmed, kept on the phone so a paying
// learner isn't shown the paywall at launch, offline or on a weak
// connection. One account at a time; removed on sign-out.
const ACCESS_KEY = "deepend.access.v1";
type SavedAccess = { userId: string; courses: Access; seatLevelCap?: string | null; seatCourse?: CourseId | null };

async function readSavedAccess(userId: string): Promise<AccessInfo | null> {
  const saved = await readJSON<SavedAccess | null>(ACCESS_KEY, null);
  if (!saved || saved.userId !== userId) return null;
  const rest = {
    seatLevelCap: typeof saved.seatLevelCap === "string" ? saved.seatLevelCap : null,
    seatCourse: typeof saved.seatCourse === "string" ? saved.seatCourse : null,
  };
  if (saved.courses === "all") return { courses: "all", ...rest };
  return Array.isArray(saved.courses) ? { courses: saved.courses.filter((c): c is CourseId => typeof c === "string"), ...rest } : null;
}

// The website's own answer (lengo: /api/mobile/access, the same rules as
// its getEntitlements): the plan, a company seat and its pilot cap, and
// Deep End for Schools access, which the app can't read for itself (the
// school tables have no app access).
//   - an answer: use it;
//   - "old-site": the website doesn't have the address yet, so work it
//     out here as before (coursesFor);
//   - null: couldn't ask (offline, a server hiccup): keep what's showing.
type SiteAnswer = { info: AccessInfo; complete: boolean } | "old-site" | null;

async function accessFromWebsite(): Promise<SiteAnswer> {
  try {
    const { data } = await supabase.auth.getSession();
    const token = data.session?.access_token;
    if (!token) return null;
    const ctrl = new AbortController();
    const timer = setTimeout(() => ctrl.abort(), 12000);
    let res: Response;
    try {
      res = await fetch(`${APP_WEBSITE}/api/mobile/access`, {
        headers: { Authorization: `Bearer ${token}`, "Cache-Control": "no-cache" },
        signal: ctrl.signal,
      });
    } finally {
      clearTimeout(timer);
    }
    if (res.status === 404 || res.status === 405) return "old-site";
    if (!res.ok) return null;
    const json = (await res.json().catch(() => null)) as {
      ok?: boolean;
      lessonsCourses?: unknown;
      seatLevelCap?: unknown;
      businessSeat?: { language?: unknown } | null;
      complete?: boolean;
    } | null;
    if (!json?.ok) return null;
    const courses: Access | null =
      json.lessonsCourses === "all"
        ? "all"
        : Array.isArray(json.lessonsCourses)
          ? json.lessonsCourses.filter((c): c is CourseId => typeof c === "string")
          : null;
    if (!courses) return null;
    const seatLevelCap = typeof json.seatLevelCap === "string" ? json.seatLevelCap : null;
    const seatCourse: CourseId | null = json.businessSeat ? (json.businessSeat.language === "en" ? "en" : "es") : null;
    return { info: { courses, seatLevelCap, seatCourse }, complete: json.complete !== false };
  } catch {
    return null;
  }
}

// Course order, for comparing a level against the pilot cap (the website's
// LEVEL_RANK in src/lib/entitlements.ts). The Spanish bonus level's
// lessons keep their progress under "cosas-coloquiales" and its unit
// checks under "colloquial": both count as that module does on the website
// (es-redesign/levels.ts accessLevel).
const LEVEL_RANK: Record<string, number> = {
  a1: 1, a2: 2, b1: 3, b2: 4, c1: 5, c2: 6, "cosas-coloquiales": 5, colloquial: 5,
  "en-a1": 1, "en-a2": 2, "en-b1": 3, "en-b2": 4, "en-c1": 5, "en-c2": 6,
};

/** Whether a level ("b1", "en-b1" or "en/b1") is beyond the pilot cap. */
export function beyondSeatCap(levelKey: string, cap: string | null): boolean {
  if (!cap) return false;
  return (LEVEL_RANK[levelKey.toLowerCase().replace(/^en\//, "en-")] ?? 99) > (LEVEL_RANK[cap] ?? 0);
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [session, setSession] = useState<Session | null>(null);
  const [loading, setLoading] = useState(true);
  const [access, setAccess] = useState<AccessInfo>(NO_ACCESS);
  const lessonsCourses = access.courses;
  const schoolStudent = session?.user?.app_metadata?.school_student === true;
  const userId = session?.user?.id;
  // The account whose plan the server has answered for in this run, so a
  // slow read of the saved copy never replaces a fresh answer.
  const confirmedFor = useRef<string | null>(null);
  // Who is signed in right now, so an answer that arrives after a
  // sign-out is dropped instead of shown or saved.
  const currentUser = useRef<string | undefined>(userId);
  currentUser.current = userId;

  const loadAccess = useCallback(async () => {
    if (!userId) {
      confirmedFor.current = null;
      setAccess(NO_ACCESS);
      return;
    }
    if (confirmedFor.current !== userId) {
      const saved = await readSavedAccess(userId);
      if (saved && confirmedFor.current !== userId && currentUser.current === userId) setAccess(saved);
    }
    const site = await accessFromWebsite();
    if (currentUser.current !== userId) return;
    // Couldn't ask (offline, weak connection): keep what's showing.
    if (site === null) return;
    if (site !== "old-site") {
      if (!site.complete) {
        // The company seat didn't load: use the answer only when nothing is
        // open yet, and don't save a possibly incomplete one.
        setAccess((current) => (current.courses !== "all" && current.courses.length === 0 ? site.info : current));
        return;
      }
      confirmedFor.current = userId;
      setAccess(site.info);
      void writeJSON(ACCESS_KEY, { userId, ...site.info } satisfies SavedAccess);
      return;
    }
    // A school account's access is only known to the website.
    if (schoolStudent) return;
    const [profileRes, businessRes] = await Promise.all([
      // "*": the website's schema decides the columns (lessons_plan_languages).
      supabase.from("profiles").select("*").eq("id", userId).single(),
      supabase.rpc("my_business"),
    ]).catch(() => [null, null] as const);
    // Couldn't read the plan (offline, weak connection): keep what's showing.
    if (currentUser.current !== userId) return;
    if (!profileRes || profileRes.error || !businessRes) return;
    const courses = coursesFor(profileRes.data, businessRes.data);
    if (businessRes.error) {
      // The plan loaded but the company seat didn't: use the plan only when
      // nothing is open yet, and don't save a possibly incomplete answer.
      setAccess((current) => (current.courses !== "all" && current.courses.length === 0 ? { ...NO_ACCESS, courses } : current));
      return;
    }
    confirmedFor.current = userId;
    setAccess({ ...NO_ACCESS, courses });
    void writeJSON(ACCESS_KEY, { userId, courses } satisfies SavedAccess);
  }, [userId, schoolStudent]);

  useEffect(() => {
    void loadAccess();
    const sub = AppState.addEventListener("change", (state) => {
      if (state === "active") void loadAccess();
    });
    return () => sub.remove();
  }, [loadAccess]);

  useEffect(() => {
    // Apple In-App Purchases: report each one to the website, then reload.
    // Not for a school student: the school pays, nothing is sold to them.
    if (userId && !schoolStudent) startPurchaseListener(() => void loadAccess());
  }, [userId, schoolStudent, loadAccess]);

  const { seatLevelCap, seatCourse } = access;
  const levelCapped = useCallback(
    (levelPath: string) => !!seatLevelCap && courseOfLevelPath(levelPath) === seatCourse && beyondSeatCap(levelPath, seatLevelCap),
    [seatLevelCap, seatCourse]
  );

  useEffect(() => {
    supabase.auth.getSession().then(async ({ data }) => {
      // Open on the saved plan, so the paywall doesn't flash at launch.
      const saved = data.session ? await readSavedAccess(data.session.user.id) : null;
      if (saved && confirmedFor.current !== data.session?.user.id) setAccess(saved);
      setSession(data.session);
      setLoading(false);
    });

    const { data: listener } = supabase.auth.onAuthStateChange((event, newSession) => {
      // Covers every way out (Settings signs out on its own client call).
      if (event === "SIGNED_OUT") void AsyncStorage.removeItem(ACCESS_KEY).catch(() => {});
      setSession(newSession);
    });

    return () => listener.subscription.unsubscribe();
  }, []);

  useEffect(() => {
    if (!userId) return;
    // Once per session, as soon as a user is known -- pulls this
    // account's flashcards down from the website (or a previous app
    // session on another device) and merges them into the local store.
    // Lesson-completion sync happens per-track instead, from
    // LessonListScreen, since it needs a levelPath.
    void syncFlashcardsFromCloud();
  }, [userId]);

  const value = useMemo<AuthState>(
    () => ({
      session,
      loading,
      lessonsCourses,
      schoolStudent,
      seatLevelCap,
      levelCapped,
      reloadAccess: loadAccess,
      signOut: async () => {
        await supabase.auth.signOut();
      },
      refreshAccess: loadAccess,
    }),
    [session, loading, lessonsCourses, schoolStudent, seatLevelCap, levelCapped, loadAccess]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth(): AuthState {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used inside <AuthProvider>");
  return ctx;
}

type BusinessRow = { role: string; language: string | null; org_status: string };

/** The website's rule (getEntitlements in lengo's src/lib/entitlements.ts). */
function coursesFor(profile: Record<string, unknown> | null, business: unknown): "all" | CourseId[] {
  const isStaff = profile?.role === "instructor" || profile?.role === "admin";
  const languages = profile?.lessons_plan_languages as CourseId[] | null | undefined;
  let courses: "all" | CourseId[] =
    isStaff || profile?.unlimited_conversations || (profile?.lessons_plan_active && !languages)
      ? "all"
      : profile?.lessons_plan_active
        ? [...(languages ?? [])]
        : [];
  const seat = ((business ?? []) as BusinessRow[]).find(
    (r) => r.role === "employee" && (r.org_status === "active" || r.org_status === "past_due") && !!r.language,
  );
  const seatCourse: CourseId | null = seat ? (seat.language === "en" ? "en" : "es") : null;
  if (seatCourse && courses !== "all" && !courses.includes(seatCourse)) courses = [...courses, seatCourse];
  return courses;
}

/** Whether the learner's plan opens a course. */
export function planCovers(courses: "all" | CourseId[], course: CourseId): boolean {
  return courses === "all" || courses.includes(course);
}
