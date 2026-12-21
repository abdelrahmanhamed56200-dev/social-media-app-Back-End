import type { NextFunction, Request, Response } from "express";
import { UserService } from "../service/user.service.js";
import { inject, injectable } from "tsyringe";
import { TOKENS } from "../../../lib/di/tokens.js";

@injectable()
export class UserController {
  constructor(@inject(TOKENS.UserService) private readonly userService: UserService) {}

  async getProfile(req: Request, res: Response, next: NextFunction) {
    try {
      const user = await this.userService.getProfile(req.user!.id);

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
      const user = await this.userService.updateProfile(req.user!.id, req.body);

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
      const data = await this.userService.updatePrivacy(req.user!.id, req.body.isPrivate);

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

      const users = await this.userService.searchUsers(search, req.user!.id, page, limit);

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

      const users = await this.userService.getSuggestions(req.user!.id, limit);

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

  uploadProfilePicture = async (req: Request, res: Response, next: NextFunction) => {
    try {
      await this.userService.uploadProfilePicture(req.file as Express.Multer.File, req.user?.id as string);
      res.json({
        success: true,
        message: "Profile picture uploaded successfully",
      });
    } catch (error) {
      next(error);
    }
  };

  generatePresignedUrl = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const { fileName, contentType } = req.body;
      const url = await this.userService.generatePresignedUrl(
        { mimetype: contentType, originalname: fileName },
        req.user?.id as string,
      );
      res.json({
        success: true,
        message: "OK",
        data: { url },
      });
    } catch (error) {
      next(error);
    }
  };

  deleteProfilePicture = async (req: Request, res: Response, next: NextFunction) => {
    try {
      await this.userService.deleteProfilePicture(req.user?.id as string);
      res.json({
        success: true,
        message: "Profile picture deleted successfully",
      });
    } catch (error) {
      next(error);
    }
  };

  createFriendRequest = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const { receiverId } = req.body;
      const userId = req.user?.sub;
      await this.userService.createFriendRequest(userId as string, receiverId);
      res.json({
        success: true,
        message: "Friend request sent successfully",
      });
    } catch (error) {
      next(error);
    }
  };

  acceptRequest = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const { requestId } = req.params;
      const userId = req.user?.sub;
      await this.userService.acceptRequest(userId as string, requestId as string);
      res.json({
        success: true,
        message: "Friend request accepted",
      });
    } catch (error) {
      next(error);
    }
  };

  rejectRequest = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const { requestId } = req.params;
      const userId = req.user?.sub;
      await this.userService.rejectRequest(userId as string, requestId as string);
      res.json({
        success: true,
        message: "Friend request rejected",
      });
    } catch (error) {
      next(error);
    }
  };

  blockUser = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const { blockedUserId } = req.body;
      const userId = req.user?.sub;
      await this.userService.blockUser(userId as string, blockedUserId as string);
      res.json({
        success: true,
        message: "Friend blocked",
      });
    } catch (error) {
      next(error);
    }
  };

  createGroup = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const userId = req.user?.sub;
      const group = await this.userService.createGroup(userId!, req.body);
      res.json({
        success: true,
        message: "Group created successfully",
        data: { group },
      });
    } catch (error) {
      next(error);
    }
  };

  getGroups = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const userId = req.user?.sub;
      const groups = await this.userService.getGroups(userId!);
      res.json({
        success: true,
        message: "Groups fetched successfully",
        data: { groups },
      });
    } catch (error) {
      next(error);
    }
  };

  getFriends = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const userId = req.user?.sub;
      const friends = await this.userService.getFriends(userId!);
      res.json({
        success: true,
        message: "Groups fetched successfully",
        data: { friends: friends },
      });
    } catch (error) {
      next(error);
    }
  };

  getPrivateMessages = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const userId = req.user?.sub;
      const friendId = req.params.friendId;
      const privateMessages = await this.userService.getPrivateMessages(userId!, friendId as string);
      res.json({
        success: true,
        message: "Private messages fetched successfully",
        data: { privateMessages: privateMessages },
      });
    } catch (error) {
      next(error);
    }
  };
  getGroupMessages = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const userId = req.user?.sub;
      const groupId = req.params.groupId;
      const groupMessages = await this.userService.getPrivateMessages(userId!, groupId as string);
      res.json({
        success: true,
        message: "Group messages fetched successfully",
        data: { groupMessages: groupMessages },
      });
    } catch (error) {
      next(error);
    }
  };
}
