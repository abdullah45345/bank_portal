import { cookies } from "next/headers";
import { NextResponse } from "next/server";

import {
  AUTH_COOKIE,
  AUTHENTICATED_GUEST_COOKIE,
  createGuestCookieConfig,
  createGuestSessionCookieValue,
  PENDING_GUEST_COOKIE,
  readGuestSessionCookieValue,
} from "@/lib/guestSession";
import { dbConnect } from "@/lib/mongodb";
import { getValidPin } from "@/lib/pinManager";
import { User } from "@/models/User";

export async function POST(request) {
  try {
    const { pin } = await request.json();

    if (!pin) {
      return NextResponse.json({ success: false, message: "PIN is required." }, { status: 400 });
    }

    const cookieStore = await cookies();
    const pendingSession = readGuestSessionCookieValue(cookieStore.get(PENDING_GUEST_COOKIE)?.value);

    if (!pendingSession) {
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
    const user = await User.findById(pendingSession.userId).exec();

    if (!user || Date.now() > new Date(user.expiresAt).getTime()) {
      const response = NextResponse.json(
        {
          success: false,
          expired: true,
          message: "Your guest access has expired. Please request a new access link.",
        },
        { status: 401 }
      );
      response.cookies.delete(PENDING_GUEST_COOKIE);
      response.cookies.delete(AUTHENTICATED_GUEST_COOKIE);
      response.cookies.delete(AUTH_COOKIE);
      return response;
    }

    const validPin = await getValidPin();

    if (pin !== validPin.pin) {
      return NextResponse.json({ success: false, message: "Invalid PIN" }, { status: 401 });
    }

    const payload = {
      userId: user._id.toString(),
      expiresAt: new Date(user.expiresAt).toISOString(),
    };

    const response = NextResponse.json({
      success: true,
      guestUserId: user._id.toString(),
    });

    response.cookies.set(
      AUTHENTICATED_GUEST_COOKIE,
      createGuestSessionCookieValue(payload),
      createGuestCookieConfig(payload.expiresAt)
    );
    response.cookies.set("auth", "true", {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      path: "/",
      sameSite: "lax",
      maxAge: createGuestCookieConfig(payload.expiresAt).maxAge,
    });
    response.cookies.delete(PENDING_GUEST_COOKIE);

    return response;
  } catch {
    return NextResponse.json({ success: false, message: "Unable to verify PIN." }, { status: 500 });
  }
}
