import type { NextFunction, Request, Response } from "express";
import { PostService } from "../service/post.service.js";
import { inject, injectable } from "tsyringe";
import { TOKENS } from "../../../lib/di/tokens.js";

@injectable()
export class PostController {
  constructor(@inject(TOKENS.PostService) private postService: PostService) {}
  async createPost(req: Request, res: Response, next: NextFunction) {
    try {
      const post = await this.postService.createPost(req.body.content, req.user!.id);

      return res.status(201).json({
        success: true,
        message: "Post created successfully",
        data: post,
      });
    } catch (error) {
      next(error);
    }
  }

  async getAllPosts(req: Request, res: Response, next: NextFunction) {
    try {
      const posts = await this.postService.getAllPosts(req.user!.id);

      return res.status(200).json({
        success: true,
        message: "Posts retrieved successfully",
        results: posts.length,
        data: posts,
      });
    } catch (error) {
      next(error);
    }
  }

  async getPostById(req: Request, res: Response, next: NextFunction) {
    try {
      const post = await this.postService.getPostById(req.params.id as string);

      return res.status(200).json({
        success: true,
        message: "Post retrieved successfully",
        data: post,
      });
    } catch (error) {
      next(error);
    }
  }

  async updatePost(req: Request, res: Response, next: NextFunction) {
    try {
      const post = await this.postService.updatePost(req.params.id as string, req.user!.id, req.body.content);

      return res.status(200).json({
        success: true,
        message: "Post updated successfully",
        data: post,
      });
    } catch (error) {
      next(error);
    }
  }

  async deletePost(req: Request, res: Response, next: NextFunction) {
    try {
      const result = await this.postService.deletePost(req.params.id as string, req.user!.id);

      return res.status(200).json({
        success: true,
        ...result,
      });
    } catch (error) {
      next(error);
    }
  }
}
