"use client";

import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";

const ONE_HOUR_MS = 60 * 60 * 1000;

function formatTimeRemaining(milliseconds) {
  const totalSeconds = Math.max(0, Math.floor(milliseconds / 1000));
  const hours = String(Math.floor(totalSeconds / 3600)).padStart(2, "0");
  const minutes = String(Math.floor((totalSeconds % 3600) / 60)).padStart(2, "0");
  const seconds = String(totalSeconds % 60).padStart(2, "0");

  return `${hours}:${minutes}:${seconds}`;
}

function formatDateTime(value) {
  return new Date(value).toLocaleString();
}

export default function AdminDashboardPage() {
  const router = useRouter();
  const [isAllowed, setIsAllowed] = useState(false);

  const [pin, setPin] = useState("");
  const [pinCreatedAt, setPinCreatedAt] = useState(null);
  const [pinRemainingTime, setPinRemainingTime] = useState(ONE_HOUR_MS);
  const [pinCopied, setPinCopied] = useState(false);
  const [pinError, setPinError] = useState("");
  const [isLoadingPin, setIsLoadingPin] = useState(true);
  const hasFetchedPin = useRef(false);

  const [guestUsername, setGuestUsername] = useState("");
  const [guestPassword, setGuestPassword] = useState("");
  const [guestExpiresAt, setGuestExpiresAt] = useState(null);
  const [guestLoginUrl, setGuestLoginUrl] = useState("");
  const [guestRemainingTime, setGuestRemainingTime] = useState(ONE_HOUR_MS);
  const [guestLinkCopied, setGuestLinkCopied] = useState(false);
  const [guestError, setGuestError] = useState("");
  const [isLoadingGuest, setIsLoadingGuest] = useState(true);
  const [accesses, setAccesses] = useState([]);
  const hasFetchedGuest = useRef(false);

  useEffect(() => {
    if (localStorage.getItem("isAdmin") === "true") {
      setIsAllowed(true);
      return;
    }

    router.replace("/admin");
  }, [router]);

  async function fetchPin() {
    setIsLoadingPin(true);
    setPinError("");

    try {
      const response = await fetch("/api/admin/pin", {
        method: "GET",
        cache: "no-store",
      });

      const data = await response.json();

      if (response.status === 401) {
        localStorage.removeItem("isAdmin");
        router.replace("/admin");
        return;
      }

      if (!response.ok || !data.success || !data.pin || !data.createdAt) {
        setPinError(data.message ?? "Unable to load access PIN.");
        return;
      }

      setPin(data.pin);
      setPinCreatedAt(data.createdAt);
    } catch {
      setPinError("Unable to load access PIN.");
    } finally {
      setIsLoadingPin(false);
    }
  }

  async function fetchGuestLink(method = "GET") {
    setIsLoadingGuest(true);
    setGuestError("");

    try {
      const response = await fetch("/api/admin/guest-link", {
        method,
        cache: "no-store",
      });

      const data = await response.json();

      if (response.status === 401) {
        localStorage.removeItem("isAdmin");
        router.replace("/admin");
        return;
      }

      if (
        !response.ok ||
        !data.success ||
        !data.username ||
        !data.password ||
        !data.expiresAt ||
        !data.loginUrl
      ) {
        setGuestError(data.message ?? "Unable to load guest access link.");
        return;
      }

      setGuestUsername(data.username);
      setGuestPassword(data.password);
      setGuestExpiresAt(data.expiresAt);
      setGuestLoginUrl(data.loginUrl);
      setAccesses(data.accesses ?? []);
    } catch {
      setGuestError("Unable to load guest access link.");
    } finally {
      setIsLoadingGuest(false);
    }
  }

  useEffect(() => {
    if (!isAllowed || hasFetchedPin.current) {
      return;
    }

    hasFetchedPin.current = true;
    void fetchPin();
  }, [isAllowed]);

  useEffect(() => {
    if (!isAllowed || hasFetchedGuest.current) {
      return;
    }

    hasFetchedGuest.current = true;
    void fetchGuestLink();
  }, [isAllowed]);

  useEffect(() => {
    if (!pinCreatedAt) {
      return;
    }

    function updateRemaining() {
      const expiresAt = new Date(pinCreatedAt).getTime() + ONE_HOUR_MS;
      const nextRemaining = Math.max(0, expiresAt - Date.now());

      setPinRemainingTime(nextRemaining);

      if (nextRemaining === 0) {
        hasFetchedPin.current = false;
        setPinCreatedAt(null);
      }
    }

    updateRemaining();
    const intervalId = window.setInterval(updateRemaining, 1000);

    return () => window.clearInterval(intervalId);
  }, [pinCreatedAt]);

  useEffect(() => {
    if (!guestExpiresAt) {
      return;
    }

    function updateRemaining() {
      const nextRemaining = Math.max(0, new Date(guestExpiresAt).getTime() - Date.now());

      setGuestRemainingTime(nextRemaining);

      if (nextRemaining === 0) {
        hasFetchedGuest.current = false;
        setGuestExpiresAt(null);
      }
    }

    updateRemaining();
    const intervalId = window.setInterval(updateRemaining, 1000);

    return () => window.clearInterval(intervalId);
  }, [guestExpiresAt]);

  useEffect(() => {
    if (!isAllowed || pinCreatedAt || hasFetchedPin.current) {
      return;
    }

    hasFetchedPin.current = true;
    void fetchPin();
  }, [isAllowed, pinCreatedAt]);

  useEffect(() => {
    if (!isAllowed || guestExpiresAt || hasFetchedGuest.current) {
      return;
    }

    hasFetchedGuest.current = true;
    void fetchGuestLink();
  }, [guestExpiresAt, isAllowed]);

  useEffect(() => {
    if (!pinCopied) {
      return;
    }

    const timeoutId = window.setTimeout(() => setPinCopied(false), 1500);
    return () => window.clearTimeout(timeoutId);
  }, [pinCopied]);

  useEffect(() => {
    if (!guestLinkCopied) {
      return;
    }

    const timeoutId = window.setTimeout(() => setGuestLinkCopied(false), 1500);
    return () => window.clearTimeout(timeoutId);
  }, [guestLinkCopied]);

  async function handleCopyPin() {
    if (!pin) {
      return;
    }

    try {
      await navigator.clipboard.writeText(pin);
      setPinCopied(true);
    } catch {
      setPinCopied(false);
    }
  }

  async function handleCopyGuestLink() {
    if (!guestLoginUrl) {
      return;
    }

    try {
      await navigator.clipboard.writeText(guestLoginUrl);
      setGuestLinkCopied(true);
    } catch {
      setGuestLinkCopied(false);
    }
  }

  async function handleRefreshGuestLink() {
    hasFetchedGuest.current = true;
    await fetchGuestLink("POST");
  }

  if (!isAllowed) {
    return null;
  }

  return (
    <main className="min-h-screen bg-[var(--hero-bg)] px-4 py-10">
      <div className="shell">
        <section className="signin-card max-w-6xl">
          <h2>Admin Dashboard</h2>
          <p className="muted">Active access management</p>

          <div className="grid gap-6 lg:grid-cols-2">
            <div className="rounded-[14px] border border-[var(--line)] bg-[var(--card-bg)] p-6 shadow-sm">
              <p className="text-sm font-semibold uppercase tracking-[0.14em] text-[#7a2d37]">
                Active Access PIN
              </p>
              {isLoadingPin ? (
                <div className="mt-5 space-y-5">
                  <div className="h-16 w-40 animate-pulse rounded-md bg-[#efe7e7]" />
                  <div className="h-11 w-32 animate-pulse rounded-md bg-[#efe7e7]" />
                  <div className="rounded-md border border-[var(--line)] bg-[#f4f3f3] px-4 py-3">
                    <div className="h-7 w-36 animate-pulse rounded-md bg-[#e4dddd]" />
                  </div>
                  <p className="text-sm font-semibold text-[#6a6670]">Loading access PIN...</p>
                </div>
              ) : (
                <>
                  <div className="mt-4 text-6xl font-bold leading-none text-[var(--top-red)]">
                    {pin || "----"}
                  </div>
                  <div className="mt-5 flex flex-wrap items-center gap-4">
                    <button
                      type="button"
                      className="signon-btn !min-w-0 !rounded-md !px-6 !py-3 !text-base"
                      onClick={handleCopyPin}
                      disabled={!pin}
                    >
                      Copy PIN
                    </button>
                    <span className="text-sm font-semibold text-[#2f5c3f]">
                      {pinCopied ? "Copied!" : ""}
                    </span>
                  </div>
                  <div className="mt-6 rounded-md border border-[var(--line)] bg-[#f4f3f3] px-4 py-3 text-[var(--text)]">
                    <span className="text-sm font-semibold text-[#6a6670]">Valid for: </span>
                    <span className="font-mono text-lg font-semibold">
                      {formatTimeRemaining(pinRemainingTime)}
                    </span>
                  </div>
                </>
              )}
              {pinError ? <p className="mt-4 text-sm font-semibold text-[#d8132c]">{pinError}</p> : null}
            </div>

            <div className="rounded-[14px] border border-[var(--line)] bg-[var(--card-bg)] p-6 shadow-sm">
              <p className="text-sm font-semibold uppercase tracking-[0.14em] text-[#7a2d37]">
                Temporary Guest Access
              </p>
              {isLoadingGuest ? (
                <div className="mt-5 space-y-5">
                  <div className="h-12 w-48 animate-pulse rounded-md bg-[#efe7e7]" />
                  <div className="h-24 w-full animate-pulse rounded-md bg-[#efe7e7]" />
                  <div className="h-11 w-44 animate-pulse rounded-md bg-[#efe7e7]" />
                  <p className="text-sm font-semibold text-[#6a6670]">Loading guest access link...</p>
                </div>
              ) : (
                <>
                  <div className="mt-4 space-y-3">
                    <div className="rounded-md border border-[var(--line)] bg-[#f8f5f5] px-4 py-3">
                      <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#6a6670]">
                        Username
                      </p>
                      <p className="mt-1 text-2xl font-bold text-[var(--top-red)]">
                        {guestUsername || "Unavailable"}
                      </p>
                    </div>
                    <div className="rounded-md border border-[var(--line)] bg-[#f8f5f5] px-4 py-3">
                      <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#6a6670]">
                        Password
                      </p>
                      <p className="mt-1 font-mono text-lg font-semibold text-[var(--text)]">
                        {guestPassword || "Unavailable"}
                      </p>
                    </div>
                    <div className="rounded-md border border-[var(--line)] bg-[#f4f3f3] px-4 py-3">
                      <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#6a6670]">
                        Login Link
                      </p>
                      <p className="mt-1 select-all break-all font-mono text-sm text-[var(--text)]">
                        {guestLoginUrl || "Unavailable"}
                      </p>
                    </div>
                  </div>
                  <div className="mt-5 flex flex-wrap items-center gap-4">
                    <button
                      type="button"
                      className="signon-btn !min-w-0 !rounded-md !px-6 !py-3 !text-base"
                      onClick={handleRefreshGuestLink}
                    >
                      Generate / Refresh Link
                    </button>
                    <button
                      type="button"
                      className="outline-btn !mt-0 !border-[var(--line)] !px-6 !py-3 !text-base"
                      onClick={handleCopyGuestLink}
                      disabled={!guestLoginUrl}
                    >
                      Copy Link
                    </button>
                    <span className="text-sm font-semibold text-[#2f5c3f]">
                      {guestLinkCopied ? "Copied!" : ""}
                    </span>
                  </div>
                  <div className="mt-6 rounded-md border border-[var(--line)] bg-[#f4f3f3] px-4 py-3 text-[var(--text)]">
                    <span className="text-sm font-semibold text-[#6a6670]">Valid for: </span>
                    <span className="font-mono text-lg font-semibold">
                      {formatTimeRemaining(guestRemainingTime)}
                    </span>
                  </div>
                </>
              )}
              {guestError ? (
                <p className="mt-4 text-sm font-semibold text-[#d8132c]">{guestError}</p>
              ) : null}
            </div>
          </div>

          <div className="mt-6 rounded-[14px] border border-[var(--line)] bg-[var(--card-bg)] p-6 shadow-sm">
            <p className="text-sm font-semibold uppercase tracking-[0.14em] text-[#7a2d37]">
              All Generated Accesses
            </p>
            <div className="mt-4 overflow-x-auto rounded-md border border-[var(--line)] bg-[#f8f5f5]">
              <table className="min-w-full text-left text-sm text-[var(--text)]">
                <thead className="bg-[#efe7e7] text-xs uppercase tracking-[0.12em] text-[#6a6670]">
                  <tr>
                    <td>Username</td>
                    <td>Password</td>
                    <td>Email</td>
                    <td>Created</td>
                    <td>Expires</td>
                    <td>Status</td>
                  </tr>
                </thead>
                <tbody>
                  {accesses.length > 0 ? (
                    accesses.map((access) => {
                      const isExpired = Date.now() > new Date(access.expiresAt).getTime();

                      return (
                        <tr key={`${access.username}-${access.createdAt}`}>
                          <td className="font-semibold">{access.username}</td>
                          <td className="font-mono">{access.password}</td>
                          <td>{access.email || "-"}</td>
                          <td>{formatDateTime(access.createdAt)}</td>
                          <td>{formatDateTime(access.expiresAt)}</td>
                          <td>
                            <span
                              className={
                                isExpired
                                  ? "font-semibold text-[#7a2d37]"
                                  : "font-semibold text-[#2f5c3f]"
                              }
                            >
                              {isExpired ? "Expired" : "Active"}
                            </span>
                          </td>
                        </tr>
                      );
                    })
                  ) : (
                    <tr>
                      <td colSpan={6} className="text-center text-[#6a6670]">
                        No guest accesses generated yet.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}
