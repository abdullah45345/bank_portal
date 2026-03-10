const PENDING_GUEST_COOKIE = "pending_guest_auth";
const AUTHENTICATED_GUEST_COOKIE = "guest_auth";
const AUTH_COOKIE = "auth";

function toBase64Url(value) {
  return btoa(value).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/g, "");
}

function fromBase64Url(value) {
  const normalized = value.replace(/-/g, "+").replace(/_/g, "/");
  const padded = normalized.padEnd(Math.ceil(normalized.length / 4) * 4, "=");
  return atob(padded);
}

function encodePayload(payload) {
  return toBase64Url(JSON.stringify(payload));
}

function decodePayload(value) {
  if (!value) {
    return null;
  }

  try {
    return JSON.parse(fromBase64Url(value));
  } catch {
    return null;
  }
}

function getMaxAge(expiresAt) {
  return Math.max(0, Math.floor((new Date(expiresAt).getTime() - Date.now()) / 1000));
}

export function createGuestSessionCookieValue(payload) {
  return encodePayload(payload);
}

export function readGuestSessionCookieValue(value) {
  return decodePayload(value);
}

export function isGuestSessionExpired(value) {
  const payload = decodePayload(value);

  if (!payload) {
    return true;
  }

  return Date.now() > new Date(payload.expiresAt).getTime();
}

export function createGuestCookieConfig(expiresAt) {
  return {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: getMaxAge(expiresAt),
  };
}

export { AUTH_COOKIE, AUTHENTICATED_GUEST_COOKIE, PENDING_GUEST_COOKIE };
