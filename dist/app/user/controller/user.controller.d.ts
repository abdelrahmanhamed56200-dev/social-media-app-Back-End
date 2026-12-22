import type { NextFunction, Request, Response } from "express";
import { UserService } from "../service/user.service.js";
export declare class UserController {
    private readonly userService;
    constructor(userService: UserService);
    getProfile(req: Request, res: Response, next: NextFunction): Promise<Response<any, Record<string, any>> | undefined>;
    updateProfile(req: Request, res: Response, next: NextFunction): Promise<Response<any, Record<string, any>> | undefined>;
    updatePrivacy(req: Request, res: Response, next: NextFunction): Promise<Response<any, Record<string, any>> | undefined>;
    searchUsers(req: Request, res: Response, next: NextFunction): Promise<Response<any, Record<string, any>> | undefined>;
    getSuggestions(req: Request, res: Response, next: NextFunction): Promise<Response<any, Record<string, any>> | undefined>;
    uploadProfilePicture: (req: Request, res: Response, next: NextFunction) => Promise<void>;
    generatePresignedUrl: (req: Request, res: Response, next: NextFunction) => Promise<void>;
    deleteProfilePicture: (req: Request, res: Response, next: NextFunction) => Promise<void>;
    createFriendRequest: (req: Request, res: Response, next: NextFunction) => Promise<void>;
    acceptRequest: (req: Request, res: Response, next: NextFunction) => Promise<void>;
    rejectRequest: (req: Request, res: Response, next: NextFunction) => Promise<void>;
    blockUser: (req: Request, res: Response, next: NextFunction) => Promise<void>;
    createGroup: (req: Request, res: Response, next: NextFunction) => Promise<void>;
    getGroups: (req: Request, res: Response, next: NextFunction) => Promise<void>;
    getFriends: (req: Request, res: Response, next: NextFunction) => Promise<void>;
    getPrivateMessages: (req: Request, res: Response, next: NextFunction) => Promise<void>;
    getGroupMessages: (req: Request, res: Response, next: NextFunction) => Promise<void>;
}
//# sourceMappingURL=user.controller.d.ts.map