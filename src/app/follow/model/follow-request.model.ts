import { model, Schema } from "mongoose";
import type { IFollowRequest } from "../interface/follow-request.interface.js";

const followRequestSchema = new Schema<IFollowRequest>(
  {
    requester: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    recipient: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    status: {
      type: String,
      enum: ["pending", "accepted", "rejected"],
      default: "pending",
      required: true,
    },
  },
  {
    timestamps: true,
  },
);

followRequestSchema.index({ requester: 1, recipient: 1 }, { unique: true });

followRequestSchema.index({ recipient: 1, status: 1 });

export const FollowRequest = model<IFollowRequest>("FollowRequest", followRequestSchema);
