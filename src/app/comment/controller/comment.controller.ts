import type { NextFunction, Request, Response } from "express";
import commentService from "../service/comment.service.js";

class CommentController {
  async createComment(req: Request, res: Response, next: NextFunction) {
    try {
      const comment = await commentService.createComment(req.body.content, req.params.postId as string, req.user!.id);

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
      const comments = await commentService.getPostComments(req.params.postId as string);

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
      const comment = await commentService.getCommentById(req.params.id as string);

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
      const comment = await commentService.updateComment(req.params.id as string, req.user!.id, req.body.content);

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
      const result = await commentService.deleteComment(req.params.id as string, req.user!.id);

      return res.status(200).json({
        success: true,
        ...result,
      });
    } catch (error) {
      next(error);
    }
  }
}

export default new CommentController();
