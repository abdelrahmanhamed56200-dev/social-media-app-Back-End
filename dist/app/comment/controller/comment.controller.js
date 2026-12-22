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
import { CommentService } from "../service/comment.service.js";
import { inject, injectable } from "tsyringe";
import { TOKENS } from "../../../lib/di/tokens.js";
let CommentController = class CommentController {
    commentService;
    constructor(commentService) {
        this.commentService = commentService;
    }
    async createComment(req, res, next) {
        try {
            const comment = await this.commentService.createComment(req.body.content, req.params.postId, req.user.id);
            return res.status(201).json({
                success: true,
                message: "Comment created successfully",
                data: comment,
            });
        }
        catch (error) {
            next(error);
        }
    }
    async getPostComments(req, res, next) {
        try {
            const comments = await this.commentService.getPostComments(req.params.postId);
            return res.status(200).json({
                success: true,
                message: "Comments retrieved successfully",
                results: comments.length,
                data: comments,
            });
        }
        catch (error) {
            next(error);
        }
    }
    async getCommentById(req, res, next) {
        try {
            const comment = await this.commentService.getCommentById(req.params.id);
            return res.status(200).json({
                success: true,
                message: "Comment retrieved successfully",
                data: comment,
            });
        }
        catch (error) {
            next(error);
        }
    }
    async updateComment(req, res, next) {
        try {
            const comment = await this.commentService.updateComment(req.params.id, req.user.id, req.body.content);
            return res.status(200).json({
                success: true,
                message: "Comment updated successfully",
                data: comment,
            });
        }
        catch (error) {
            next(error);
        }
    }
    async deleteComment(req, res, next) {
        try {
            const result = await this.commentService.deleteComment(req.params.id, req.user.id);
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
CommentController = __decorate([
    injectable(),
    __param(0, inject(TOKENS.CommentService)),
    __metadata("design:paramtypes", [CommentService])
], CommentController);
export { CommentController };
//# sourceMappingURL=comment.controller.js.map