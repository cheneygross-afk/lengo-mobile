import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import { AppState } from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import type { Session } from "@supabase/supabase-js";
import { supabase } from "@/lib/supabase/client";
import { readJSON, writeJSON } from "@/lib/storage/asyncStore";
import { syncFlashcardsFromCloud } from "@/lib/flashcards/store";
import type { CourseId } from "@/lib/courses";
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
  /** Reads the plan again (after an Apple purchase or restore). */
  reloadAccess: () => Promise<void>;
  signOut: () => Promise<void>;
  /** Reloads lessonsCourses now (e.g. right after the survey's free months go on). */
  refreshAccess: () => Promise<void>;
};

const AuthContext = createContext<AuthState | null>(null);

type Access = "all" | CourseId[];

// The last plan the server confirmed, kept on the phone so a paying
// learner isn't shown the paywall at launch, offline or on a weak
// connection. One account at a time; removed on sign-out.
const ACCESS_KEY = "deepend.access.v1";
type SavedAccess = { userId: string; courses: Access };

async function readSavedAccess(userId: string): Promise<Access | null> {
  const saved = await readJSON<SavedAccess | null>(ACCESS_KEY, null);
  if (!saved || saved.userId !== userId) return null;
  if (saved.courses === "all") return "all";
  return Array.isArray(saved.courses) ? saved.courses.filter((c): c is CourseId => typeof c === "string") : null;
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [session, setSession] = useState<Session | null>(null);
  const [loading, setLoading] = useState(true);
  const [lessonsCourses, setLessonsCourses] = useState<Access>([]);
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
      setLessonsCourses([]);
      return;
    }
    if (confirmedFor.current !== userId) {
      const saved = await readSavedAccess(userId);
      if (saved && confirmedFor.current !== userId && currentUser.current === userId) setLessonsCourses(saved);
    }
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
      setLessonsCourses((current) => (current !== "all" && current.length === 0 ? courses : current));
      return;
    }
    confirmedFor.current = userId;
    setLessonsCourses(courses);
    void writeJSON(ACCESS_KEY, { userId, courses } satisfies SavedAccess);
  }, [userId]);

  useEffect(() => {
    void loadAccess();
    const sub = AppState.addEventListener("change", (state) => {
      if (state === "active") void loadAccess();
    });
    return () => sub.remove();
  }, [loadAccess]);

  useEffect(() => {
    // Apple In-App Purchases: report each one to the website, then reload.
    if (userId) startPurchaseListener(() => void loadAccess());
  }, [userId, loadAccess]);

  useEffect(() => {
    supabase.auth.getSession().then(async ({ data }) => {
      // Open on the saved plan, so the paywall doesn't flash at launch.
      const saved = data.session ? await readSavedAccess(data.session.user.id) : null;
      if (saved && confirmedFor.current !== data.session?.user.id) setLessonsCourses(saved);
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
      reloadAccess: loadAccess,
      signOut: async () => {
        await supabase.auth.signOut();
      },
      refreshAccess: loadAccess,
    }),
    [session, loading, lessonsCourses, loadAccess]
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
