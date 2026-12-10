import { Platform } from "react-native";
import type { Purchase, ProductSubscription } from "expo-iap";
import { supabase } from "@/lib/supabase/client";
import { APP_WEBSITE, IS_LANGUAGES_APP, LANGUAGES_APP_ID } from "@/lib/appVariant";
import type { CourseId } from "@/lib/courses";

// In-app subscriptions: Apple on iPhone, Google Play on Android (the
// Spanish app; Play billing added 2026-12-10 so Android learners outside
// the US, who see no website plans, can pay at all). Apple requires anything that unlocks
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
export const GOOGLE_IAP = Platform.OS === "android" && !IS_LANGUAGES_APP;
/** The app can sell Premium itself (Apple or Google Play). */
export const STORE_IAP = APPLE_IAP || GOOGLE_IAP;

// Google Play: whichever of these the Play Console has. A Play
// subscription can hold several base plans ("monthly", "yearly"), so one
// product id may give both plans.
const GOOGLE_PRODUCT_IDS = [
  "com.deependspanish.app.premium.es.monthly",
  "com.deependspanish.app.premium.es.yearly",
  "com.deependspanish.app.premium.es",
  "premium_es",
];

// Loaded only on the phones, when first needed: the web build never
// touches the native module.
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
  /** Google Play: the base plan's offer token, needed to buy it. */
  offerToken?: string;
  /** Unique per plan (a Play product can hold two base plans). */
  key: string;
};

let connected: Promise<boolean> | null = null;

function connect(): Promise<boolean> {
  if (!STORE_IAP) return Promise.resolve(false);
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

type PlayOffer = {
  id?: string;
  basePlanIdAndroid?: string | null;
  offerTokenAndroid?: string | null;
  displayPrice: string;
  price?: number;
  period?: { unit: string; value: number } | null;
};

async function loadGooglePlans(): Promise<ApplePlan[]> {
  const products = ((await iap().fetchProducts({ skus: GOOGLE_PRODUCT_IDS, type: "subs" })) ?? []) as (ProductSubscription & {
    subscriptionOffers?: PlayOffer[];
  })[];
  const plans: ApplePlan[] = [];
  for (const p of products) {
    // One plan per base plan: its own offer (no promotion on top).
    const byBase = new Map<string, PlayOffer>();
    for (const o of p.subscriptionOffers ?? []) {
      const base = o.basePlanIdAndroid ?? o.id ?? "";
      if (!o.offerTokenAndroid || !base) continue;
      const current = byBase.get(base);
      if (!current || o.id === base) byBase.set(base, o);
    }
    for (const [base, o] of byBase) {
      const yearly = o.period?.unit === "year" || /year|annual/i.test(base) || /year/i.test(p.id);
      plans.push({
        productId: p.id,
        price: o.displayPrice,
        amount: typeof o.price === "number" ? o.price : null,
        period: yearly ? "year" : "month",
        title: p.title || p.displayName || "Premium",
        offerToken: o.offerTokenAndroid!,
        key: `${p.id}:${base}`,
      });
    }
  }
  return plans;
}

export async function loadPlans(course: CourseId): Promise<ApplePlan[]> {
  if (!(await connect())) return [];
  if (GOOGLE_IAP) return course === "es" ? loadGooglePlans().catch(() => []) : [];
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
      key: p.id,
    }));
}

/** Sends the store's purchases to the website, which checks and records
 * them: Apple's signed transactions, or Google Play purchase tokens. */
async function reportToWebsite(purchases: Purchase[]): Promise<boolean> {
  const signed = purchases.map((p) => p.purchaseToken).filter((t): t is string => !!t);
  if (signed.length === 0) return false;
  const { data } = await supabase.auth.getSession();
  const token = data.session?.access_token;
  if (!token) return false;
  const body = GOOGLE_IAP
    ? {
        purchases: purchases
          .filter((p) => !!p.purchaseToken)
          .map((p) => ({
            purchaseToken: p.purchaseToken,
            productId: p.productId,
            packageName: (p as { packageNameAndroid?: string | null }).packageNameAndroid ?? "com.deependspanish.app",
          })),
      }
    : { signedTransactions: signed };
  try {
    const res = await fetch(`${APP_WEBSITE}/api/mobile/${GOOGLE_IAP ? "google" : "apple"}/purchase`, {
      method: "POST",
      headers: { Authorization: `Bearer ${token}`, "Content-Type": "application/json" },
      body: JSON.stringify(body),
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
  if (!STORE_IAP || listening) return;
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

/** Opens the store's purchase sheet; resolves when it finishes, fails or is cancelled. */
export async function buy(plan: ApplePlan, userId: string): Promise<{ ok: boolean; cancelled?: boolean; message?: string }> {
  const productId = plan.productId;
  if (!(await connect())) return { ok: false, message: GOOGLE_IAP ? "Google Play isn't available right now." : "The App Store isn't available right now." };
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
      request: GOOGLE_IAP
        ? {
            google: {
              skus: [productId],
              subscriptionOffers: plan.offerToken ? [{ sku: productId, offerToken: plan.offerToken }] : undefined,
              obfuscatedAccountId: userId,
            },
          }
        : { apple: { sku: productId, appAccountToken: userId } },
    }).catch((e: unknown) => {
      listeners.delete(l);
      const msg = e instanceof Error ? e.message : String(e);
      const cancelled = /cancel/i.test(msg);
      resolve({ ok: false, cancelled, message: cancelled ? undefined : msg });
    });
  });
}

/** "Restore purchases": re-sends every active subscription on this Apple ID or Google account. */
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
    await iap().deepLinkToSubscriptions(GOOGLE_IAP ? { packageNameAndroid: "com.deependspanish.app" } : {});
  } catch {
    // nothing else to open
  }
}

export const TERMS_URL = `${APP_WEBSITE}/terms`;
export const PRIVACY_URL = `${APP_WEBSITE}/privacy`;
