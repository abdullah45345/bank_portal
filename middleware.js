import { NextResponse } from "next/server";

import {
  AUTH_COOKIE,
  AUTHENTICATED_GUEST_COOKIE,
  PENDING_GUEST_COOKIE,
  isGuestSessionExpired,
} from "@/lib/guestSession";

export function middleware(request) {
  const pathname = request.nextUrl.pathname;
  const auth = request.cookies.get(AUTH_COOKIE)?.value === "true";
  const guestSessionCookie = request.cookies.get(AUTHENTICATED_GUEST_COOKIE)?.value;
  const hasExpiredGuestSession = auth && isGuestSessionExpired(guestSessionCookie);

  if (hasExpiredGuestSession) {
    const response = NextResponse.redirect(new URL("/", request.url));
    response.cookies.delete(AUTH_COOKIE);
    response.cookies.delete(AUTHENTICATED_GUEST_COOKIE);
    response.cookies.delete(PENDING_GUEST_COOKIE);
    return response;
  }

  if (auth && pathname === "/") {
    return NextResponse.redirect(new URL("/accounts", request.url));
  }

  if (!auth && pathname.startsWith("/accounts")) {
    return NextResponse.redirect(new URL("/", request.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/", "/accounts/:path*"],
};
