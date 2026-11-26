import type { NextFunction, Request, Response } from "express";
import followService from "../service/follow.service.js";

class FollowController {
  async followUser(req: Request, res: Response, next: NextFunction) {
    try {
      const result = await followService.followUser(req.user!.id, req.params.userId as string);

      return res.status(201).json({
        success: true,
        message: "User followed successfully",
        data: result,
      });
    } catch (error) {
      next(error);
    }
  }

  async unfollowUser(req: Request, res: Response, next: NextFunction) {
    try {
      await followService.unfollowUser(req.user!.id, req.params.userId as string);

      return res.status(200).json({
        success: true,
        message: "User unfollowed successfully",
      });
    } catch (error) {
      next(error);
    }
  }

  async getFollowers(req: Request, res: Response, next: NextFunction) {
    try {
      const page = Number(req.query.page) || 1;
      const limit = Number(req.query.limit) || 20;

      const data = await followService.getFollowers(req.params.userId as string, page, limit);

      return res.status(200).json({
        success: true,
        message: "Followers retrieved successfully",
        data,
      });
    } catch (error) {
      next(error);
    }
  }

  async getFollowing(req: Request, res: Response, next: NextFunction) {
    try {
      const page = Number(req.query.page) || 1;
      const limit = Number(req.query.limit) || 20;

      const data = await followService.getFollowing(req.params.userId as string, page, limit);

      return res.status(200).json({
        success: true,
        message: "Following retrieved successfully",
        data,
      });
    } catch (error) {
      next(error);
    }
  }

  async getFollowRequests(req: Request, res: Response, next: NextFunction) {
    try {
      const page = Number(req.query.page) || 1;
      const limit = Number(req.query.limit) || 20;

      const data = await followService.getFollowRequests(req.user!.id, page, limit);

      return res.status(200).json({
        success: true,
        message: "Follow requests retrieved successfully",
        data,
      });
    } catch (error) {
      next(error);
    }
  }

  async acceptFollowRequest(req: Request, res: Response, next: NextFunction) {
    try {
      const data = await followService.acceptFollowRequest(req.user!.id, req.params.requestId as string);

      return res.status(200).json({
        success: true,
        message: "Follow request accepted successfully",
        data,
      });
    } catch (error) {
      next(error);
    }
  }

  async rejectFollowRequest(req: Request, res: Response, next: NextFunction) {
    try {
      const data = await followService.rejectFollowRequest(req.user!.id, req.params.requestId as string);

      return res.status(200).json({
        success: true,
        message: "Follow request rejected successfully",
        data,
      });
    } catch (error) {
      next(error);
    }
  }
}

export default new FollowController();
