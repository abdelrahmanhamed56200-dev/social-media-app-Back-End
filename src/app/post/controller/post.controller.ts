import type { NextFunction, Request, Response } from "express";
import postService from "../service/post.service.js";

class PostController {
  async createPost(req: Request, res: Response, next: NextFunction) {
    try {
      const post = await postService.createPost(req.body.content, req.user!.id);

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
      const posts = await postService.getAllPosts(req.user!.id);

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
      const post = await postService.getPostById(req.params.id as string);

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
      const post = await postService.updatePost(req.params.id as string, req.user!.id, req.body.content);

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
      const result = await postService.deletePost(req.params.id as string, req.user!.id);

      return res.status(200).json({
        success: true,
        ...result,
      });
    } catch (error) {
      next(error);
    }
  }
}

export default new PostController();
