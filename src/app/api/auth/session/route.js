import { cookies } from "next/headers";
import { NextResponse } from "next/server";

import {
  AUTH_COOKIE,
  AUTHENTICATED_GUEST_COOKIE,
  PENDING_GUEST_COOKIE,
  readGuestSessionCookieValue,
} from "@/lib/guestSession";
import { dbConnect } from "@/lib/mongodb";
import { User } from "@/models/User";

export async function GET() {
  const cookieStore = await cookies();
  const guestSession = readGuestSessionCookieValue(cookieStore.get(AUTHENTICATED_GUEST_COOKIE)?.value);

  if (!guestSession) {
    return NextResponse.json(
      {
        success: false,
        expired: true,
        message: "Your guest access has expired. Please request a new access link.",
      },
      { status: 401 }
    );
  }

  await dbConnect();
  const user = await User.findById(guestSession.userId).exec();

  if (!user || Date.now() > new Date(user.expiresAt).getTime()) {
    const response = NextResponse.json(
      {
        success: false,
        expired: true,
        message: "Your guest access has expired. Please request a new access link.",
      },
      { status: 401 }
    );
    response.cookies.delete(AUTHENTICATED_GUEST_COOKIE);
    response.cookies.delete(PENDING_GUEST_COOKIE);
    response.cookies.delete(AUTH_COOKIE);
    return response;
  }

  return NextResponse.json({
    success: true,
    guestUserId: user._id.toString(),
    expiresAt: new Date(user.expiresAt).toISOString(),
  });
}
