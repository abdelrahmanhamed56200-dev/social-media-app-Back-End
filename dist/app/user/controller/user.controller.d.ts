import type { NextFunction, Request, Response } from "express";
declare class UserController {
    private readonly userService;
    getProfile(req: Request, res: Response, next: NextFunction): Promise<Response<any, Record<string, any>> | undefined>;
    updateProfile(req: Request, res: Response, next: NextFunction): Promise<Response<any, Record<string, any>> | undefined>;
    updatePrivacy(req: Request, res: Response, next: NextFunction): Promise<Response<any, Record<string, any>> | undefined>;
    searchUsers(req: Request, res: Response, next: NextFunction): Promise<Response<any, Record<string, any>> | undefined>;
    getSuggestions(req: Request, res: Response, next: NextFunction): Promise<Response<any, Record<string, any>> | undefined>;
    uploadProfilePicture: (req: Request, res: Response, next: NextFunction) => Promise<void>;
    generatePresignedUrl: (req: Request, res: Response, next: NextFunction) => Promise<void>;
    deleteProfilePicture: (req: Request, res: Response, next: NextFunction) => Promise<void>;
}
declare const _default: UserController;
export default _default;
//# sourceMappingURL=user.controller.d.ts.map