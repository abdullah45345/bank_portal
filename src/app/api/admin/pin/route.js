import { cookies } from "next/headers";
import { NextResponse } from "next/server";

import { dbConnect } from "@/lib/mongodb";
import { getValidPin } from "@/lib/pinManager";

export async function GET() {
  const cookieStore = await cookies();
  const isAdmin = cookieStore.get("admin_session")?.value === "true";

  if (!isAdmin) {
    return NextResponse.json({ success: false, message: "Unauthorized" }, { status: 401 });
  }

  await dbConnect();
  const { pin, createdAt } = await getValidPin();

  return NextResponse.json({
    success: true,
    pin,
    createdAt,
  });
}
