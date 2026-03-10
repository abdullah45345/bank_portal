"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";

export default function SignOffLink({ className = "" }) {
  const router = useRouter();
  const [isSigningOut, setIsSigningOut] = useState(false);

  async function handleSignOff(event) {
    event.preventDefault();

    if (isSigningOut) {
      return;
    }

    setIsSigningOut(true);

    try {
      await fetch("/api/auth/logout", {
        method: "POST",
      });
    } finally {
      localStorage.removeItem("isAuthenticated");
      sessionStorage.removeItem("guestUserId");
      router.replace("/");
      router.refresh();
      setIsSigningOut(false);
    }
  }

  return (
    <a href="/" className={className} onClick={handleSignOff}>
      {isSigningOut ? "Signing Off..." : "Sign Off"}
    </a>
  );
}
