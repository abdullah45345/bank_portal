import { NextResponse } from "next/server";

import {
  AUTH_COOKIE,
  AUTHENTICATED_GUEST_COOKIE,
  createGuestCookieConfig,
  createGuestSessionCookieValue,
  PENDING_GUEST_COOKIE,
} from "@/lib/guestSession";
import { dbConnect } from "@/lib/mongodb";
import { User } from "@/models/User";

export async function POST(request) {
  try {
    const { username, password } = await request.json();

    if (!username || !password) {
      return NextResponse.json(
        { success: false, message: "Username and password are required." },
        { status: 400 }
      );
    }

    await dbConnect();
    const user = await User.findOne({ username }).exec();

    if (!user || user.password !== password) {
      return NextResponse.json(
        { success: false, message: "Invalid username or password." },
        { status: 401 }
      );
    }

    if (Date.now() > new Date(user.expiresAt).getTime()) {
      const response = NextResponse.json({ success: false, expired: true }, { status: 401 });
      response.cookies.delete(PENDING_GUEST_COOKIE);
      response.cookies.delete(AUTHENTICATED_GUEST_COOKIE);
      response.cookies.delete(AUTH_COOKIE);
      return response;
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
      PENDING_GUEST_COOKIE,
      createGuestSessionCookieValue(payload),
      createGuestCookieConfig(payload.expiresAt)
    );
    response.cookies.delete(AUTHENTICATED_GUEST_COOKIE);
    response.cookies.delete(AUTH_COOKIE);

    return response;
  } catch {
    return NextResponse.json({ success: false, message: "Unable to process login." }, { status: 500 });
  }
}
