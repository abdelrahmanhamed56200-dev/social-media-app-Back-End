import type { NextFunction, Request, Response } from "express";
import { AuthService } from "../service/auth.service.js";
export declare class AuthController {
    private readonly authService;
    constructor(authService: AuthService);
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
//# sourceMappingURL=auth.controller.d.ts.map