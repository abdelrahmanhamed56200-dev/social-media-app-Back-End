import type { NextFunction, Request, Response } from "express";
import userService from "../service/user.service.js";

class UserController {
  async getProfile(req: Request, res: Response, next: NextFunction) {
    try {
      const user = await userService.getProfile(req.user!.id);

      return res.status(200).json({
        success: true,
        message: "Profile retrieved successfully",
        data: user,
      });
    } catch (error) {
      next(error);
    }
  }

  async updateProfile(req: Request, res: Response, next: NextFunction) {
    try {
      const user = await userService.updateProfile(req.user!.id, req.body);

      return res.status(200).json({
        success: true,
        message: "Profile updated successfully",
        data: user,
      });
    } catch (error) {
      next(error);
    }
  }

  async updatePrivacy(req: Request, res: Response, next: NextFunction) {
    try {
      const data = await userService.updatePrivacy(req.user!.id, req.body.isPrivate);

      return res.status(200).json({
        success: true,
        message: "Privacy settings updated successfully",
        data,
      });
    } catch (error) {
      next(error);
    }
  }

  async searchUsers(req: Request, res: Response, next: NextFunction) {
    try {
      const search = String(req.query.search ?? "");
      const page = Number(req.query.page) || 1;
      const limit = Number(req.query.limit) || 20;

      const users = await userService.searchUsers(search, req.user!.id, page, limit);

      return res.status(200).json({
        success: true,
        message: "Users retrieved successfully",
        results: users.length,
        data: users,
      });
    } catch (error) {
      next(error);
    }
  }

  async getSuggestions(req: Request, res: Response, next: NextFunction) {
    try {
      const limit = Number(req.query.limit) || 10;

      const users = await userService.getSuggestions(req.user!.id, limit);

      return res.status(200).json({
        success: true,
        message: "User suggestions retrieved successfully",
        results: users.length,
        data: users,
      });
    } catch (error) {
      next(error);
    }
  }
}

export default new UserController();
