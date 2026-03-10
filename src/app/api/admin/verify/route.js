import { NextResponse } from "next/server";

export async function POST(request) {
  try {
    const { pin } = await request.json();
    const adminPin = process.env.ADMIN_PIN;

    if (!adminPin) {
      return NextResponse.json(
        { success: false, message: "Admin PIN is not configured" },
        { status: 500 }
      );
    }

    if (pin === adminPin) {
      const response = NextResponse.json({ success: true });

      response.cookies.set({
        name: "admin_session",
        value: "true",
        httpOnly: true,
        sameSite: "lax",
        secure: process.env.NODE_ENV === "production",
        path: "/",
        maxAge: 60 * 60 * 8,
      });

      return response;
    }

    return NextResponse.json({ success: false, message: "Invalid PIN" }, { status: 401 });
  } catch {
    return NextResponse.json(
      { success: false, message: "Invalid request payload" },
      { status: 400 }
    );
  }
}
