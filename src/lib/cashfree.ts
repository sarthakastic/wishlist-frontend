/**
 * Cashfree.js v3 checkout, loaded on demand in the browser only.
 *
 * The browser never sees API keys: the backend creates the order and returns a
 * short-lived payment_session_id. Whatever checkout() resolves with, the result
 * is confirmed with the backend before anything is shown as paid.
 */

const SDK_URL = "https://sdk.cashfree.com/js/v3/cashfree.js";

type CashfreeMode = "sandbox" | "production";

export interface CheckoutResult {
  error?: { message?: string; code?: string };
  redirect?: boolean;
  paymentDetails?: { paymentMessage?: string };
}

interface CashfreeInstance {
  checkout(options: {
    paymentSessionId: string;
    redirectTarget: "_modal" | "_self" | "_top" | "_blank";
  }): Promise<CheckoutResult>;
}

declare global {
  interface Window {
    Cashfree?: (options: { mode: CashfreeMode }) => CashfreeInstance;
  }
}

let scriptPromise: Promise<void> | null = null;
const instances = new Map<CashfreeMode, CashfreeInstance>();

function loadScript(): Promise<void> {
  if (typeof window === "undefined") {
    return Promise.reject(new Error("Checkout is only available in the browser"));
  }
  if (window.Cashfree) return Promise.resolve();

  // One script tag per page, however many times checkout opens
  scriptPromise ??= new Promise<void>((resolve, reject) => {
    const script = document.createElement("script");
    script.src = SDK_URL;
    script.async = true;
    script.onload = () => resolve();
    script.onerror = () => {
      scriptPromise = null;
      script.remove();
      reject(new Error("Couldn't load the payment window. Please try again."));
    };
    document.head.appendChild(script);
  });
  return scriptPromise;
}

async function getCashfree(mode: CashfreeMode): Promise<CashfreeInstance> {
  await loadScript();
  let instance = instances.get(mode);
  if (!instance) {
    if (!window.Cashfree) throw new Error("Payment window is unavailable");
    instance = window.Cashfree({ mode });
    instances.set(mode, instance);
  }
  return instance;
}

/** Opens Cashfree's payment popup. Resolves when it closes, paid or not. */
export async function openCashfreeCheckout(
  paymentSessionId: string,
  mode: CashfreeMode,
): Promise<CheckoutResult> {
  const cashfree = await getCashfree(mode);
  return cashfree.checkout({ paymentSessionId, redirectTarget: "_modal" });
}
