export const API_BASE_URL =
  process.env.NEXT_PUBLIC_API_BASE_URL ?? "http://localhost:8000";

/** Name of the HttpOnly cookie the backend sets on login (read only by proxy.ts). */
export const AUTH_COOKIE_NAME = "wisho_access_token";

/** The backend stores amounts without a currency; display them in this one. */
export const DISPLAY_CURRENCY = "INR";
export const DISPLAY_LOCALE = "en-IN";
