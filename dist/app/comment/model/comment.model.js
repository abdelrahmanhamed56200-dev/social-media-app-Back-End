import { model, Schema, Types } from "mongoose";
const schema = new Schema({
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
//# sourceMappingURL=comment.model.js.map