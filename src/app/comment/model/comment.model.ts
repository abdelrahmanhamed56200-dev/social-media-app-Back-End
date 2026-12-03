import { model, Schema, Types } from "mongoose";

export interface IComment {
  content: string;
  userId: Types.ObjectId;
  postId: Types.ObjectId;
}

const schema = new Schema<IComment>({
  content: {
    type: String,
    required: true,
    trim: true,
    minlength: 1,
  },
  userId: {
    type: Schema.Types.ObjectId,
    ref: "User",
    required: true,
  },
  postId: {
    type: Schema.Types.ObjectId,
    ref: "Post",
    required: true,
  },
});

export const Comment = model("Comment", schema);
