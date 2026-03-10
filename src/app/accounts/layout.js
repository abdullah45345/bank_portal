import { cookies } from "next/headers";
import { redirect } from "next/navigation";

import { AUTH_COOKIE, AUTHENTICATED_GUEST_COOKIE, isGuestSessionExpired } from "@/lib/guestSession";

export default async function AccountsLayout({ children }) {
  const cookieStore = await cookies();
  const auth = cookieStore.get(AUTH_COOKIE)?.value === "true";
  const guestSession = cookieStore.get(AUTHENTICATED_GUEST_COOKIE)?.value;

  if (!auth || !guestSession || isGuestSessionExpired(guestSession)) {
    redirect("/");
  }

  return children;
}
