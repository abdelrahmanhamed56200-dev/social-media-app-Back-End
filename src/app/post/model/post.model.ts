import { model, Schema, Types } from "mongoose";
import type { IPost } from "../interface/post.interface.js";

const schema = new Schema<IPost>({
  content: {
    type: String,
    required: true,
    trim: true,
    minlength: 1,
    maxlength: 200,
  },
  userId: {
    type: Schema.Types.ObjectId,
    ref: "User",
    required: true,
  },
  commentsCount: {
    type: Number,
    default: 0,
  },
  reactionsCount: {
    type: Number,
    default: 0,
  },
  allowsComments: {
    type: Boolean,
    default: true,
  },
});

export const Post = model("Post", schema);
