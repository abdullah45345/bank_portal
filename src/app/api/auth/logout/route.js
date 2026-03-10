import { NextResponse } from "next/server";

import { AUTH_COOKIE, AUTHENTICATED_GUEST_COOKIE, PENDING_GUEST_COOKIE } from "@/lib/guestSession";

export async function POST() {
  const response = NextResponse.json({ success: true });

  response.cookies.delete(AUTH_COOKIE);
  response.cookies.delete(AUTHENTICATED_GUEST_COOKIE);
  response.cookies.delete(PENDING_GUEST_COOKIE);

  return response;
}
