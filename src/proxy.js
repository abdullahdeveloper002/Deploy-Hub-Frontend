import { NextResponse } from "next/server";
import { SESSION_COOKIE } from "@/shared/lib/session";

// Quick first check: no session cookie means not logged in, so go to /login
// before rendering anything. The real check (is the session valid?) happens in
// requireUser() on each protected page, because a cookie can be expired.
export function proxy(request) {
  if (!request.cookies.has(SESSION_COOKIE)) {
    const loginUrl = new URL("/login", request.url);
    loginUrl.searchParams.set("next", request.nextUrl.pathname);
    return NextResponse.redirect(loginUrl);
  }
  return NextResponse.next();
}

export const config = {
  matcher: ["/dashboard/:path*"],
};
