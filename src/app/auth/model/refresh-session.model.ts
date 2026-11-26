import { model, Schema } from "mongoose";
import type { IRefreshSession } from "../interface/refresh-session.interface.js";

const refreshSessionSchema = new Schema<IRefreshSession>(
  {
    userId: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: true,
      index: true,
    },

    tokenHash: {
      type: String,
      required: true,
      unique: true,
    },

    jti: {
      type: String,
      required: true,
      unique: true,
    },

    familyId: {
      type: String,
      required: true,
      index: true,
    },

    deviceInfo: {
      type: String,
      trim: true,
    },

    status: {
      type: String,
      enum: ["active", "rotated", "revoked"],
      default: "active",
      required: true,
    },

    expiresAt: {
      type: Date,
      required: true,
    },

    replacedBy: {
      type: Schema.Types.ObjectId,
      ref: "RefreshSession",
    },
  },
  {
    timestamps: true,
  },
);

refreshSessionSchema.index({ expiresAt: 1 }, { expireAfterSeconds: 0 });

export const RefreshSession = model<IRefreshSession>("RefreshSession", refreshSessionSchema);
