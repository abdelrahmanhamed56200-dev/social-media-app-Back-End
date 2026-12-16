import { Types } from "mongoose";
import { AppError } from "../../../lib/error/error.js";
import commentRepository from "../repository/comment.repository.js";
import postRepository from "../../post/repository/post.repository.js";
export class CommentService {
    async createComment(content, postId, userId) {
        if (!Types.ObjectId.isValid(postId)) {
            throw new AppError("Invalid post ID", 400);
        }
        if (!Types.ObjectId.isValid(userId)) {
            throw new AppError("Invalid user ID", 400);
        }
        if (!content?.trim()) {
            throw new AppError("Comment content is required", 400);
        }
        const post = await postRepository.findById(postId);
        if (!post) {
            throw new AppError("Post not found", 404);
        }
        if (!post.allowsComments) {
            throw new AppError("Comments are disabled for this post", 403);
        }
        const comment = await commentRepository.create({
            content: content.trim(),
            userId: new Types.ObjectId(userId),
            postId: new Types.ObjectId(postId),
        });
        await postRepository.update({ _id: post._id }, { $inc: { commentsCount: 1 } });
        return comment;
    }
    async getPostComments(postId) {
        if (!Types.ObjectId.isValid(postId)) {
            throw new AppError("Invalid post ID", 400);
        }
        const post = await postRepository.findById(postId);
        if (!post) {
            throw new AppError("Post not found", 404);
        }
        return commentRepository.findAll({
            postId: new Types.ObjectId(postId),
        });
    }
    async getCommentById(commentId) {
        if (!Types.ObjectId.isValid(commentId)) {
            throw new AppError("Invalid comment ID", 400);
        }
        const comment = await commentRepository.findById(commentId);
        if (!comment) {
            throw new AppError("Comment not found", 404);
        }
        return comment;
    }
    async updateComment(commentId, userId, content) {
        if (!Types.ObjectId.isValid(commentId)) {
            throw new AppError("Invalid comment ID", 400);
        }
        if (!Types.ObjectId.isValid(userId)) {
            throw new AppError("Invalid user ID", 400);
        }
        if (!content?.trim()) {
            throw new AppError("Comment content is required", 400);
        }
        const comment = await commentRepository.findById(commentId);
        if (!comment) {
            throw new AppError("Comment not found", 404);
        }
        if (comment.userId.toString() !== userId) {
            throw new AppError("You are not allowed to update this comment", 403);
        }
        return commentRepository.update({
            _id: comment._id,
            userId: new Types.ObjectId(userId),
        }, {
            $set: {
                content: content.trim(),
            },
        });
    }
    async deleteComment(commentId, userId) {
        if (!Types.ObjectId.isValid(commentId)) {
            throw new AppError("Invalid comment ID", 400);
        }
        if (!Types.ObjectId.isValid(userId)) {
            throw new AppError("Invalid user ID", 400);
        }
        const comment = await commentRepository.findById(commentId);
        if (!comment) {
            throw new AppError("Comment not found", 404);
        }
        const post = await postRepository.findById(comment.postId.toString());
        const isCommentOwner = comment.userId.toString() === userId;
        const isPostOwner = post?.userId.toString() === userId;
        if (!isCommentOwner && !isPostOwner) {
            throw new AppError("You are not allowed to delete this comment", 403);
        }
        const result = await commentRepository.delete({
            _id: comment._id,
        });
        if (result.deletedCount > 0 && post) {
            await postRepository.update({
                _id: post._id,
                commentsCount: { $gt: 0 },
            }, {
                $inc: { commentsCount: -1 },
            });
        }
        return {
            message: "Comment deleted successfully",
        };
    }
}
export default new CommentService();
//# sourceMappingURL=comment.service.js.map