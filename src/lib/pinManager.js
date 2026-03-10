import "server-only";

import { Types } from "mongoose";

import { AccessPin } from "@/models/AccessPin";

const ACCESS_PIN_ID = new Types.ObjectId("000000000000000000000001");
const PIN_TTL_MS = 60 * 60 * 1000;

function generatePin() {
  return String(Math.floor(Math.random() * 9000) + 1000);
}

export async function getValidPin() {
  const now = new Date();
  const existingPin = await AccessPin.findById(ACCESS_PIN_ID).lean().exec();

  if (!existingPin) {
    const pin = generatePin();

    await AccessPin.findByIdAndUpdate(
      ACCESS_PIN_ID,
      {
        _id: ACCESS_PIN_ID,
        pin,
        createdAt: now,
      },
      { upsert: true, new: true, setDefaultsOnInsert: true }
    );

    return { pin, createdAt: now };
  }

  const createdAt = new Date(existingPin.createdAt);
  const isExpired = Date.now() - createdAt.getTime() > PIN_TTL_MS;

  if (!isExpired) {
    return { pin: existingPin.pin, createdAt };
  }

  const pin = generatePin();

  await AccessPin.findByIdAndUpdate(
    ACCESS_PIN_ID,
    {
      pin,
      createdAt: now,
    },
    { new: true }
  );

  return { pin, createdAt: now };
}

export { PIN_TTL_MS };
