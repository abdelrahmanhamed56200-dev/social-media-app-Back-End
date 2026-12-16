import type { NextFunction, Request, Response } from "express";
import { CommentService } from "../service/comment.service.js";
import { inject, injectable } from "tsyringe";
import { TOKENS } from "../../../lib/di/tokens.js";

@injectable()
export class CommentController {
  constructor(@inject(TOKENS.CommentService) private readonly commentService: CommentService) {}
  async createComment(req: Request, res: Response, next: NextFunction) {
    try {
      const comment = await this.commentService.createComment(
        req.body.content,
        req.params.postId as string,
        req.user!.id,
      );

      return res.status(201).json({
        success: true,
        message: "Comment created successfully",
        data: comment,
      });
    } catch (error) {
      next(error);
    }
  }

  async getPostComments(req: Request, res: Response, next: NextFunction) {
    try {
      const comments = await this.commentService.getPostComments(req.params.postId as string);

      return res.status(200).json({
        success: true,
        message: "Comments retrieved successfully",
        results: comments.length,
        data: comments,
      });
    } catch (error) {
      next(error);
    }
  }

  async getCommentById(req: Request, res: Response, next: NextFunction) {
    try {
      const comment = await this.commentService.getCommentById(req.params.id as string);

      return res.status(200).json({
        success: true,
        message: "Comment retrieved successfully",
        data: comment,
      });
    } catch (error) {
      next(error);
    }
  }

  async updateComment(req: Request, res: Response, next: NextFunction) {
    try {
      const comment = await this.commentService.updateComment(req.params.id as string, req.user!.id, req.body.content);

      return res.status(200).json({
        success: true,
        message: "Comment updated successfully",
        data: comment,
      });
    } catch (error) {
      next(error);
    }
  }

  async deleteComment(req: Request, res: Response, next: NextFunction) {
    try {
      const result = await this.commentService.deleteComment(req.params.id as string, req.user!.id);

      return res.status(200).json({
        success: true,
        ...result,
      });
    } catch (error) {
      next(error);
    }
  }
}
