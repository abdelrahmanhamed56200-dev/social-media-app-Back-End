var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
import { Types } from "mongoose";
import { AppError } from "../../../lib/error/error.js";
import { CommentRepository } from "../repository/comment.repository.js";
import { PostRepository } from "../../post/repository/post.repository.js";
import { inject, injectable } from "tsyringe";
import { TOKENS } from "../../../lib/di/tokens.js";
let CommentService = class CommentService {
    postRepository;
    commentRepository;
    constructor(postRepository, commentRepository) {
        this.postRepository = postRepository;
        this.commentRepository = commentRepository;
    }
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
        const post = await this.postRepository.findById(postId);
        if (!post) {
            throw new AppError("Post not found", 404);
        }
        if (!post.allowsComments) {
            throw new AppError("Comments are disabled for this post", 403);
        }
        const comment = await this.commentRepository.create({
            content: content.trim(),
            userId: new Types.ObjectId(userId),
            postId: new Types.ObjectId(postId),
        });
        await this.postRepository.update({ _id: post._id }, { $inc: { commentsCount: 1 } });
        return comment;
    }
    async getPostComments(postId) {
        if (!Types.ObjectId.isValid(postId)) {
            throw new AppError("Invalid post ID", 400);
        }
        const post = await this.postRepository.findById(postId);
        if (!post) {
            throw new AppError("Post not found", 404);
        }
        return this.commentRepository.getMany({
            postId: new Types.ObjectId(postId),
        });
    }
    async getCommentById(commentId) {
        if (!Types.ObjectId.isValid(commentId)) {
            throw new AppError("Invalid comment ID", 400);
        }
        const comment = await this.commentRepository.findById(commentId);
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
        const comment = await this.commentRepository.findById(commentId);
        if (!comment) {
            throw new AppError("Comment not found", 404);
        }
        if (comment.userId.toString() !== userId) {
            throw new AppError("You are not allowed to update this comment", 403);
        }
        return this.commentRepository.update({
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
        const comment = await this.commentRepository.findById(commentId);
        if (!comment) {
            throw new AppError("Comment not found", 404);
        }
        const post = await this.postRepository.findById(comment.postId.toString());
        const isCommentOwner = comment.userId.toString() === userId;
        const isPostOwner = post?.userId.toString() === userId;
        if (!isCommentOwner && !isPostOwner) {
            throw new AppError("You are not allowed to delete this comment", 403);
        }
        const result = await this.commentRepository.delete({
            _id: comment._id,
        });
        if (result.deletedCount > 0 && post) {
            await this.postRepository.update({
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
};
CommentService = __decorate([
    injectable(),
    __param(0, inject(TOKENS.PostRepository)),
    __param(1, inject(TOKENS.CommentRepository)),
    __metadata("design:paramtypes", [PostRepository,
        CommentRepository])
], CommentService);
export { CommentService };
//# sourceMappingURL=comment.service.js.map