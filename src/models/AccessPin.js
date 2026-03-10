import { model, models, Schema } from "mongoose";

const accessPinSchema = new Schema(
  {
    pin: { type: String, required: true },
    createdAt: { type: Date, default: Date.now, required: true },
  },
  {
    versionKey: false,
  }
);

export const AccessPin = models.AccessPin || model("AccessPin", accessPinSchema);
