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
import { PostService } from "../service/post.service.js";
import { inject, injectable } from "tsyringe";
import { TOKENS } from "../../../lib/di/tokens.js";
let PostController = class PostController {
    postService;
    constructor(postService) {
        this.postService = postService;
    }
    async createPost(req, res, next) {
        try {
            const post = await this.postService.createPost(req.body.content, req.user.id);
            return res.status(201).json({
                success: true,
                message: "Post created successfully",
                data: post,
            });
        }
        catch (error) {
            next(error);
        }
    }
    async getAllPosts(req, res, next) {
        try {
            const posts = await this.postService.getAllPosts(req.user.id);
            return res.status(200).json({
                success: true,
                message: "Posts retrieved successfully",
                results: posts.length,
                data: posts,
            });
        }
        catch (error) {
            next(error);
        }
    }
    async getPostById(req, res, next) {
        try {
            const post = await this.postService.getPostById(req.params.id);
            return res.status(200).json({
                success: true,
                message: "Post retrieved successfully",
                data: post,
            });
        }
        catch (error) {
            next(error);
        }
    }
    async updatePost(req, res, next) {
        try {
            const post = await this.postService.updatePost(req.params.id, req.user.id, req.body.content);
            return res.status(200).json({
                success: true,
                message: "Post updated successfully",
                data: post,
            });
        }
        catch (error) {
            next(error);
        }
    }
    async deletePost(req, res, next) {
        try {
            const result = await this.postService.deletePost(req.params.id, req.user.id);
            return res.status(200).json({
                success: true,
                ...result,
            });
        }
        catch (error) {
            next(error);
        }
    }
};
PostController = __decorate([
    injectable(),
    __param(0, inject(TOKENS.PostService)),
    __metadata("design:paramtypes", [PostService])
], PostController);
export { PostController };
//# sourceMappingURL=post.controller.js.map