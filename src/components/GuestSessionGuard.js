"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

import MessageModal from "@/components/MessageModal";
import PageLoader from "./pageLoading";

export default function GuestSessionGuard({ children }) {
  const router = useRouter();
  const [isChecking, setIsChecking] = useState(true);
  const [expiredMessage, setExpiredMessage] = useState("");

  useEffect(() => {
    let isMounted = true;

    async function validateSession() {
      try {
        const response = await fetch("/api/auth/session", {
          method: "GET",
          cache: "no-store",
        });

        const data = await response.json();

        if (!isMounted) {
          return;
        }

        if (!response.ok || !data.success) {
          localStorage.removeItem("isAuthenticated");
          sessionStorage.removeItem("guestUserId");
          setExpiredMessage(
            data.message ?? "Your guest access has expired. Please request a new access link."
          );
          return;
        }

        localStorage.setItem("isAuthenticated", "true");
        if (data.guestUserId) {
          sessionStorage.setItem("guestUserId", data.guestUserId);
        }
      } catch {
        if (!isMounted) {
          return;
        }

        localStorage.removeItem("isAuthenticated");
        sessionStorage.removeItem("guestUserId");
        setExpiredMessage("Your guest access has expired. Please request a new access link.");
      } finally {
        if (isMounted) {
          setIsChecking(false);
        }
      }
    }

    void validateSession();

    return () => {
      isMounted = false;
    };
  }, []);

  function handleClose() {
    setExpiredMessage("");
    router.replace("/");
  }

  if (isChecking) {
    return (
      <PageLoader/>
      // <div className="min-h-screen bg-[var(--hero-bg)]">
      //   <div className="shell flex min-h-screen items-center justify-center px-4">
      //     <div className="signin-card w-full max-w-md p-6">
      //       <div className="h-8 w-40 animate-pulse rounded-md bg-[#efe7e7]" />
      //       <div className="mt-4 h-4 w-full animate-pulse rounded-md bg-[#efe7e7]" />
      //       <div className="mt-2 h-4 w-3/4 animate-pulse rounded-md bg-[#efe7e7]" />
      //     </div>
      //   </div>
      // </div>
    );
  }

  if (expiredMessage) {
    return (
      <>
        <div className="min-h-screen bg-[var(--hero-bg)]" />
        <MessageModal open message={expiredMessage} onClose={handleClose} />
      </>
    );
  }

  return children;
}
