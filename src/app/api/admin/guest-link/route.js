import { cookies, headers } from "next/headers";
import { NextResponse } from "next/server";

import { dbConnect } from "@/lib/mongodb";
import {
  createFreshGuestAccount,
  getGuestAccounts,
  getOrCreateGuestAccount,
} from "@/lib/guestAccountManager";

async function buildGuestLinkResponse(guestAccount) {
  const allGuestAccounts = await getGuestAccounts();
  const headerStore = await headers();
  const host = headerStore.get("x-forwarded-host") ?? headerStore.get("host") ?? "";
  const protocol =
    headerStore.get("x-forwarded-proto") ??
    (process.env.NODE_ENV === "production" ? "https" : "http");
  const loginUrl = `${protocol}://${host}?username=${encodeURIComponent(
    guestAccount.username
  )}&password=${encodeURIComponent(guestAccount.password)}`;

  return NextResponse.json({
    success: true,
    username: guestAccount.username,
    password: guestAccount.password,
    expiresAt: guestAccount.expiresAt,
    loginUrl,
    accesses: allGuestAccounts,
  });
}

async function ensureAdmin() {
  const cookieStore = await cookies();
  return cookieStore.get("admin_session")?.value === "true";
}

export async function GET() {
  const isAdmin = await ensureAdmin();

  if (!isAdmin) {
    return NextResponse.json({ success: false, message: "Unauthorized" }, { status: 401 });
  }

  await dbConnect();
  const guestAccount = await getOrCreateGuestAccount();
  return buildGuestLinkResponse(guestAccount);
}

export async function POST() {
  const isAdmin = await ensureAdmin();

  if (!isAdmin) {
    return NextResponse.json({ success: false, message: "Unauthorized" }, { status: 401 });
  }

  await dbConnect();
  const guestAccount = await createFreshGuestAccount();
  return buildGuestLinkResponse(guestAccount);
}
