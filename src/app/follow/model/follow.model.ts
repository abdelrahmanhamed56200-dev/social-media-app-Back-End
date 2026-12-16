import { model, Schema } from "mongoose";
import type { IFollow } from "../interface/follow.interface.js";

const followSchema = new Schema<IFollow>(
  {
    follower: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    following: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
  },
  {
    timestamps: true,
  },
);

followSchema.index({ follower: 1, following: 1 }, { unique: true });

followSchema.index({ following: 1 });
followSchema.index({ follower: 1 });

export const Follow = model<IFollow>("Follow", followSchema);
