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
import { PostRepository } from "../repository/post.repository.js";
import { CommentRepository } from "../../comment/repository/comment.repository.js";
import { inject, injectable } from "tsyringe";
import { TOKENS } from "../../../lib/di/tokens.js";
let PostService = class PostService {
    postRepository;
    commentRepository;
    userRepository;
    constructor(postRepository, commentRepository, userRepository) {
        this.postRepository = postRepository;
        this.commentRepository = commentRepository;
        this.userRepository = userRepository;
    }
    createPost = async (dto, userId) => {
        if (!dto.content?.trim()) {
            throw new AppError("Post content is required", 400);
        }
        if (!Types.ObjectId.isValid(userId)) {
            throw new AppError("Invalid user ID", 400);
        }
        const post = await this.postRepository.create({
            content: dto.content.trim(),
            userId: new Types.ObjectId(userId),
            commentsCount: dto.commentsCount,
            reactionsCount: dto.reactionsCount,
            allowsComments: dto.allowsComments ?? true,
            isDeleted: false,
        });
        const user = await this.userRepository.getOne({ _id: userId });
        post.user = user;
        return post;
    };
    async getAllPosts(userId) {
        if (!Types.ObjectId.isValid(userId)) {
            throw new AppError("Invalid user ID", 400);
        }
        return this.postRepository.getMany({
            userId: new Types.ObjectId(userId),
        });
    }
    async getPostById(postId) {
        if (!Types.ObjectId.isValid(postId)) {
            throw new AppError("Invalid post ID", 400);
        }
        const post = await this.postRepository.findById(postId);
        if (!post) {
            throw new AppError("Post not found", 404);
        }
        return post;
    }
    async updatePost(postId, userId, content) {
        if (!Types.ObjectId.isValid(postId)) {
            throw new AppError("Invalid post ID", 400);
        }
        if (!Types.ObjectId.isValid(userId)) {
            throw new AppError("Invalid user ID", 400);
        }
        if (!content?.trim()) {
            throw new AppError("Post content is required", 400);
        }
        const post = await this.postRepository.findById(postId);
        if (!post) {
            throw new AppError("Post not found", 404);
        }
        if (post.userId.toString() !== userId) {
            throw new AppError("You are not allowed to update this post", 403);
        }
        const updatedPost = await this.postRepository.update({
            _id: post._id,
            userId: new Types.ObjectId(userId),
        }, {
            $set: {
                content: content.trim(),
            },
        });
        return updatedPost;
    }
    async deletePost(postId, userId) {
        if (!Types.ObjectId.isValid(postId)) {
            throw new AppError("Invalid post ID", 400);
        }
        if (!Types.ObjectId.isValid(userId)) {
            throw new AppError("Invalid user ID", 400);
        }
        const post = await this.postRepository.findById(postId);
        if (!post) {
            throw new AppError("Post not found", 404);
        }
        if (post.userId.toString() !== userId) {
            throw new AppError("You are not allowed to delete this post", 403);
        }
        await this.commentRepository.deleteMany({
            postId: post._id,
        });
        await this.postRepository.delete({
            _id: post._id,
            userId: new Types.ObjectId(userId),
        });
        return { message: "Post deleted successfully" };
    }
};
PostService = __decorate([
    injectable(),
    __param(0, inject(TOKENS.PostRepository)),
    __param(1, inject(TOKENS.CommentRepository)),
    __param(2, inject(TOKENS.UserRepository)),
    __metadata("design:paramtypes", [PostRepository,
        CommentRepository, Function])
], PostService);
export { PostService };
//# sourceMappingURL=post.service.js.map