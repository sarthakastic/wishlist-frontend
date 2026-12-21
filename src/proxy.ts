import { NextResponse, type NextRequest } from "next/server";

import { AUTH_COOKIE_NAME } from "@/lib/config";

const AUTH_PAGES = ["/login"];
// Open to everyone, signed in or not: the contact and policy pages (LEGAL_LINKS)
const PUBLIC_PAGE = /^\/(contact|terms|privacy|refund-policy)$/;

/**
 * Optimistic route guard: only checks that the auth cookie exists. The backend
 * still validates it on every request, and a 401 there sends the user back to
 * /login (see QueryProvider).
 */
export function proxy(request: NextRequest) {
  const { pathname, searchParams } = request.nextUrl;
  const hasSession = request.cookies.has(AUTH_COOKIE_NAME);
  const isAuthPage = AUTH_PAGES.some((p) => pathname.startsWith(p));

  if (PUBLIC_PAGE.test(pathname)) return NextResponse.next();

  // The landing page is for visitors; signed-in users go straight to their dashboard.
  // A stale cookie is caught there: the API's 401 sends them to /login?reason=…
  if (pathname === "/") {
    return hasSession
      ? NextResponse.redirect(new URL("/dashboard", request.url))
      : NextResponse.next();
  }

  if (!hasSession && !isAuthPage) {
    return NextResponse.redirect(new URL("/login", request.url));
  }

  // `reason` means the app sent the user here (e.g. a rejected cookie), so stay
  if (
    hasSession &&
    isAuthPage &&
    !searchParams.has("reason") &&
    !searchParams.has("error")
  ) {
    return NextResponse.redirect(new URL("/dashboard", request.url));
  }

  return NextResponse.next();
}

export const config = {
  // Everything except the backend (/api, which does its own auth), Next internals,
  // static files and images
  matcher: [
    "/((?!api/|_next/static|_next/image|favicon.ico|.*\\.(?:png|jpg|jpeg|svg|webp|ico)$).*)",
  ],
};
