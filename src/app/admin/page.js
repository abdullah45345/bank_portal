"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

export default function AdminPage() {
  const router = useRouter();
  const [pin, setPin] = useState("");
  const [error, setError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    if (localStorage.getItem("isAdmin") === "true") {
      router.replace("/admin/dashboard");
    }
  }, [router]);

  async function handleSubmit(event) {
    event.preventDefault();
    setError("");
    setIsSubmitting(true);

    try {
      const response = await fetch("/api/admin/verify", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ pin }),
      });

      const data = await response.json();

      if (data.success) {
        localStorage.setItem("isAdmin", "true");
        router.replace("/admin/dashboard");
        return;
      }

      setError(data.message ?? "Invalid PIN");
    } catch {
      setError("Unable to verify PIN. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <main className="min-h-screen flex items-center justify-center px-4 bg-[var(--hero-bg)]">
      <section className="signin-card w-full max-w-md" aria-label="Admin PIN login">
        <h2>Admin Access</h2>
        <p className="muted">Enter your admin PIN to continue.</p>

        <form onSubmit={handleSubmit}>
          <div className="field-wrap">
            <label htmlFor="admin-pin">PIN</label>
            <input
              id="admin-pin"
              type="password"
              inputMode="numeric"
              autoComplete="off"
              placeholder="Enter PIN"
              value={pin}
              onChange={(event) => setPin(event.target.value)}
              required
            />
          </div>

          {error ? (
            <p className="px-5 pb-2 text-sm font-semibold text-[#d8132c]" role="alert">
              {error}
            </p>
          ) : null}

          <div className="actions-row">
            <button type="submit" className="signon-btn" disabled={isSubmitting}>
              {isSubmitting ? "Checking..." : "Enter Admin Panel"}
            </button>
          </div>
        </form>
      </section>
    </main>
  );
}
