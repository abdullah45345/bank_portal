import { cookies } from "next/headers";
import { redirect } from "next/navigation";

import HomeLoginPage from "@/components/HomeLoginPage";
import { AUTH_COOKIE, AUTHENTICATED_GUEST_COOKIE, isGuestSessionExpired } from "@/lib/guestSession";

export default async function Home({ searchParams }) {
  const cookieStore = await cookies();
  const auth = cookieStore.get(AUTH_COOKIE)?.value === "true";
  const guestSession = cookieStore.get(AUTHENTICATED_GUEST_COOKIE)?.value;

  if (auth && guestSession && !isGuestSessionExpired(guestSession)) {
    redirect("/accounts/start#/accounts/home/accountsummary");
  }

  const params = await searchParams;

  return (
    <HomeLoginPage
      initialUsername={params?.username ?? ""}
      initialPassword={params?.password ?? ""}
    />
  );
}
