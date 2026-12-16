import type { HydratedDocument } from "mongoose";
import type { IUser } from "../../user/interface/user.interface.js";
import type { RegisterDto } from "../dto/index.js";
export declare class AuthService {
    private readonly userRepository;
    private getOtpKey;
    constructor();
    baseFunction<T>(email: string, code: string, purpose: "verify" | "enable-2step" | "login" | "reset", fn: (user: HydratedDocument<IUser>) => Promise<T>): Promise<T>;
    issueSession(user: HydratedDocument<IUser>): Promise<{
        accessToken: string;
        refreshToken: string;
    }>;
    register(registerDto: RegisterDto): Promise<any>;
    verifyAccount(email: string, code: string): Promise<any>;
    sendEnable2StepOtp(userId: string): Promise<void>;
    enable2stepVerification(userId: string, code: string): Promise<any>;
    verifyCodeToLogin(email: string, code: string): Promise<{
        accessToken: string;
        refreshToken: string;
    }>;
    login(email: string, password: string): Promise<{
        accessToken: string;
        refreshToken: string;
    } | {
        requiresOtp: boolean;
    }>;
    sendOtp(email: string): Promise<void>;
    resetPassword(email: string, code: string, newPassword: string): Promise<void>;
    loginWithGoogle(idToken: string): Promise<{
        accessToken: string;
        refreshToken: string;
    }>;
    refreshSession(refreshToken: string): Promise<{
        accessToken: string;
        refreshToken: string;
    }>;
    logout(refreshToken: string): Promise<void>;
}
declare const _default: AuthService;
export default _default;
//# sourceMappingURL=auth.service.d.ts.map