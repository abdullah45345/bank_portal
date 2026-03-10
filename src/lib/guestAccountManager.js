import "server-only";

import { User } from "@/models/User";

const GUEST_CHARSET = "abcdefghijklmnopqrstuvwxyz1234567890";
const GUEST_PREFIX = "guest";
const GUEST_PASSWORD_LENGTH = 10;
const GUEST_TTL_MS = 60 * 60 * 1000;
let ensureIndexesPromise = null;

function randomString(length) {
  let value = "";

  for (let index = 0; index < length; index += 1) {
    const randomIndex = Math.floor(Math.random() * GUEST_CHARSET.length);
    value += GUEST_CHARSET[randomIndex];
  }

  return value;
}

async function generateUniqueUsername() {
  while (true) {
    const username = `${GUEST_PREFIX}${randomString(3)}`;
    const existingUser = await User.exists({ username });

    if (!existingUser) {
      return username;
    }
  }
}

function generatePassword() {
  return randomString(GUEST_PASSWORD_LENGTH);
}

async function ensureGuestIndexes() {
  if (!ensureIndexesPromise) {
    ensureIndexesPromise = (async () => {
      await User.createCollection().catch(() => undefined);

      const indexes = await User.collection.indexes();
      const emailIndex = indexes.find((index) => index.name === "email_1");

      if (emailIndex?.unique) {
        await User.collection.dropIndex("email_1");
      }
    })().catch((error) => {
      ensureIndexesPromise = null;
      throw error;
    });
  }

  await ensureIndexesPromise;
}

async function createGuestAccount() {
  await ensureGuestIndexes();

  const createdAt = new Date();
  const expiresAt = new Date(createdAt.getTime() + GUEST_TTL_MS);
  const account = await User.create({
    username: await generateUniqueUsername(),
    password: generatePassword(),
    email: "",
    createdAt,
    expiresAt,
  });

  return {
    username: account.username,
    password: account.password,
    email: account.email,
    createdAt: account.createdAt,
    expiresAt: account.expiresAt,
  };
}

export async function getOrCreateGuestAccount() {
  await ensureGuestIndexes();

  const latestGuestAccount = await User.findOne({
    username: { $regex: `^${GUEST_PREFIX}` },
  })
    .sort({ createdAt: -1 })
    .lean()
    .exec();

  if (!latestGuestAccount) {
    return createGuestAccount();
  }

  const expiresAt = new Date(latestGuestAccount.expiresAt);

  if (Date.now() <= expiresAt.getTime()) {
    return {
      username: latestGuestAccount.username,
      password: latestGuestAccount.password,
      email: latestGuestAccount.email,
      createdAt: new Date(latestGuestAccount.createdAt),
      expiresAt,
    };
  }

  return createGuestAccount();
}

export async function createFreshGuestAccount() {
  return createGuestAccount();
}

export async function getGuestAccounts() {
  await ensureGuestIndexes();

  const accounts = await User.find({
    username: { $regex: `^${GUEST_PREFIX}` },
  })
    .sort({ createdAt: -1 })
    .lean()
    .exec();

  return accounts.map((account) => ({
    username: account.username,
    password: account.password,
    email: account.email,
    createdAt: new Date(account.createdAt),
    expiresAt: new Date(account.expiresAt),
  }));
}

export { GUEST_TTL_MS };
