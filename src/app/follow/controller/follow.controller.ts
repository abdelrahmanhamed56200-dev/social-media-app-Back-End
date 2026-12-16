import type { NextFunction, Request, Response } from "express";
import { FollowService } from "../service/follow.service.js";
import { inject, injectable } from "tsyringe";
import { TOKENS } from "../../../lib/di/tokens.js";

@injectable()
export class FollowController {
  constructor(@inject(TOKENS.FollowService) private readonly followService: FollowService) {}
  async followUser(req: Request, res: Response, next: NextFunction) {
    try {
      const result = await this.followService.followUser(req.user!.id, req.params.userId as string);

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
      await this.followService.unfollowUser(req.user!.id, req.params.userId as string);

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

      const data = await this.followService.getFollowers(req.params.userId as string, page, limit);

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

      const data = await this.followService.getFollowing(req.params.userId as string, page, limit);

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

      const data = await this.followService.getFollowRequests(req.user!.id, page, limit);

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
      const data = await this.followService.acceptFollowRequest(req.user!.id, req.params.requestId as string);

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
      const data = await this.followService.rejectFollowRequest(req.user!.id, req.params.requestId as string);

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
