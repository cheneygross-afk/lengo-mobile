import { Platform } from "react-native";
import type { Purchase, ProductSubscription } from "expo-iap";
import { supabase } from "@/lib/supabase/client";
import { APP_WEBSITE, IS_LANGUAGES_APP, LANGUAGES_APP_ID } from "@/lib/appVariant";
import type { CourseId } from "@/lib/courses";

// Apple In-App Purchase (iOS only). Apple requires anything that unlocks
// paid lessons in an iPhone app to be buyable in the app too (guideline
// 3.1.1), so both apps sell Premium through Apple alongside the website.
// Each purchase is checked by the website (/api/mobile/apple/purchase,
// with Apple's signature) before it opens anything; renewals and
// cancellations reach the website from Apple directly.
//
// Products (App Store Connect, one subscription group per course):
//   Deep End Languages: com.deependlanguages.app.premium.<course>.monthly
//   Deep End (Spanish): com.deependspanish.app.premium.es.monthly / .yearly

export const APPLE_IAP = Platform.OS === "ios";

// Loaded only on iPhone, when first needed: the web build and Android
// never touch the native module.
// eslint-disable-next-line @typescript-eslint/no-require-imports
const iap = (): typeof import("expo-iap") => require("expo-iap");

const SPANISH_APP_ID = "com.deependspanish.app";

export function productIdsFor(course: CourseId): string[] {
  if (IS_LANGUAGES_APP) return [`${LANGUAGES_APP_ID}.premium.${course}.monthly`];
  return [`${SPANISH_APP_ID}.premium.es.monthly`, `${SPANISH_APP_ID}.premium.es.yearly`];
}

export type ApplePlan = {
  productId: string;
  price: string;
  /** The price as a number, when the App Store gives one (for "save N%"). */
  amount: number | null;
  period: "month" | "year";
  title: string;
};

let connected: Promise<boolean> | null = null;

function connect(): Promise<boolean> {
  if (!APPLE_IAP) return Promise.resolve(false);
  if (!connected) {
    connected = iap().initConnection()
      .then(() => true)
      .catch(() => {
        connected = null;
        return false;
      });
  }
  return connected;
}

export async function loadPlans(course: CourseId): Promise<ApplePlan[]> {
  if (!(await connect())) return [];
  const ids = productIdsFor(course);
  const products = ((await iap().fetchProducts({ skus: ids, type: "subs" })) ?? []) as ProductSubscription[];
  return ids
    .map((id) => products.find((p) => p.id === id))
    .filter((p): p is ProductSubscription => !!p)
    .map((p) => ({
      productId: p.id,
      price: p.displayPrice,
      amount: typeof (p as { price?: number | null }).price === "number" ? (p as { price: number }).price : null,
      period: p.id.endsWith(".yearly") ? "year" : "month",
      title: p.title || p.displayName || "Premium",
    }));
}

/** Sends Apple's signed transactions to the website, which records them. */
async function reportToWebsite(purchases: Purchase[]): Promise<boolean> {
  const signed = purchases.map((p) => p.purchaseToken).filter((t): t is string => !!t);
  if (signed.length === 0) return false;
  const { data } = await supabase.auth.getSession();
  const token = data.session?.access_token;
  if (!token) return false;
  try {
    const res = await fetch(`${APP_WEBSITE}/api/mobile/apple/purchase`, {
      method: "POST",
      headers: { Authorization: `Bearer ${token}`, "Content-Type": "application/json" },
      body: JSON.stringify({ signedTransactions: signed }),
    });
    const json = await res.json().catch(() => ({}));
    return !!json.ok;
  } catch {
    return false;
  }
}

type Listener = (result: { ok: boolean; cancelled?: boolean; message?: string }) => void;
const listeners = new Set<Listener>();
let listening = false;
let onAccessChangedNow: () => void = () => {};

/**
 * Starts listening for finished purchases (once per app run). Unfinished
 * transactions replay on launch, so a purchase the website never heard
 * about is reported the next time the app opens.
 */
export function startPurchaseListener(onAccessChanged: () => void) {
  onAccessChangedNow = onAccessChanged;
  if (!APPLE_IAP || listening) return;
  listening = true;
  void connect().then((ok) => {
    if (!ok) return;
    iap().purchaseUpdatedListener(async (purchase) => {
      const saved = await reportToWebsite([purchase]);
      if (saved) {
        try {
          await iap().finishTransaction({ purchase, isConsumable: false });
        } catch {
          // Apple replays it next launch; the website upsert is idempotent.
        }
        onAccessChangedNow();
      }
      listeners.forEach((l) =>
        l(saved ? { ok: true } : { ok: false, message: "Your purchase went through, but we couldn't unlock it yet. Try Restore purchases in a minute." }),
      );
    });
    iap().purchaseErrorListener((error) => {
      const cancelled = String(error?.code ?? "").toLowerCase().includes("cancel");
      listeners.forEach((l) => l({ ok: false, cancelled, message: cancelled ? undefined : error?.message || "The purchase didn't go through." }));
    });
  });
}

/** Opens Apple's purchase sheet; resolves when it finishes, fails or is cancelled. */
export async function buy(productId: string, userId: string): Promise<{ ok: boolean; cancelled?: boolean; message?: string }> {
  if (!(await connect())) return { ok: false, message: "The App Store isn't available right now." };
  return new Promise((resolve) => {
    const l: Listener = (r) => {
      listeners.delete(l);
      resolve(r);
    };
    listeners.add(l);
    iap().requestPurchase({
      type: "subs",
      // The learner's id goes along with the purchase so renewals from
      // Apple find the right account.
      request: { apple: { sku: productId, appAccountToken: userId } },
    }).catch((e: unknown) => {
      listeners.delete(l);
      const msg = e instanceof Error ? e.message : String(e);
      const cancelled = /cancel/i.test(msg);
      resolve({ ok: false, cancelled, message: cancelled ? undefined : msg });
    });
  });
}

/** "Restore purchases": re-sends every active Apple subscription on this Apple ID. */
export async function restore(): Promise<{ ok: boolean; found: number }> {
  if (!(await connect())) return { ok: false, found: 0 };
  try {
    await iap().restorePurchases();
  } catch {
    // still read what's there
  }
  const purchases = ((await iap().getAvailablePurchases()) ?? []) as Purchase[];
  if (purchases.length === 0) return { ok: true, found: 0 };
  const ok = await reportToWebsite(purchases);
  return { ok, found: purchases.length };
}

export async function manageAppleSubscriptions() {
  if (!(await connect())) return;
  try {
    await iap().deepLinkToSubscriptions({});
  } catch {
    // nothing else to open
  }
}

export const TERMS_URL = `${APP_WEBSITE}/terms`;
export const PRIVACY_URL = `${APP_WEBSITE}/privacy`;
