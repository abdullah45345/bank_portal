import { NextResponse } from "next/server";

import { dbConnect } from "@/lib/mongodb";
import { User } from "@/models/User";

export async function GET() {
  try {
    await dbConnect();

    const createdUser = await User.create({
      username: `guest${Date.now().toString(36).slice(-6)}`,
      password: Math.random().toString(36).slice(2, 12),
      email: "",
      expiresAt: new Date(Date.now() + 60 * 60 * 1000),
    });

    return NextResponse.json({
      success: true,
      message: "MongoDB connected",
      user: createdUser,
    });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Unknown error";

    return NextResponse.json(
      {
        success: false,
        message: "MongoDB connection failed",
        error: message,
      },
      { status: 500 }
    );
  }
}
