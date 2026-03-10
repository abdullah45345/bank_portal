import { model, models, Schema } from "mongoose";

const userSchema = new Schema(
  {
    username: { type: String, required: true, unique: true },
    password: { type: String, required: true },
    email: { type: String, default: "" },
    createdAt: { type: Date, default: Date.now, required: true },
    expiresAt: { type: Date, required: true },
  },
  {
    versionKey: false,
  }
);

export const User = models.User || model("User", userSchema);
