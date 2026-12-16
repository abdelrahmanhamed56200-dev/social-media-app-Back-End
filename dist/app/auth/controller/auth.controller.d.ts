import type { NextFunction, Request, Response } from "express";
declare class AuthController {
    private authService;
    constructor();
    register: (req: Request, res: Response, next: NextFunction) => Promise<void>;
    login: (req: Request, res: Response, next: NextFunction) => Promise<void>;
    refresh: (req: Request, res: Response, next: NextFunction) => Promise<void>;
    logout: (req: Request, res: Response, next: NextFunction) => Promise<void>;
    verifyAccount: (req: Request, res: Response, next: NextFunction) => Promise<void>;
    sendOtp: (req: Request, res: Response, next: NextFunction) => Promise<void>;
    resetPassword: (req: Request, res: Response, next: NextFunction) => Promise<void>;
    verifyCodeToLogin: (req: Request, res: Response, next: NextFunction) => Promise<void>;
    loginWithGoogle: (req: Request, res: Response, next: NextFunction) => Promise<void>;
    sendEnable2StepOtp: (req: Request, res: Response, next: NextFunction) => Promise<void>;
    enable2stepVerification: (req: Request, res: Response, next: NextFunction) => Promise<void>;
}
declare const _default: AuthController;
export default _default;
//# sourceMappingURL=auth.controller.d.ts.map