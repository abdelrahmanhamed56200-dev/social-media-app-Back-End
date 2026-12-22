var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
import { AuthService } from "../service/auth.service.js";
import { clearAuthCookies, setAuthCookies } from "../utils/cookies.js";
import { unauthorized } from "../errors.js";
import { inject, injectable } from "tsyringe";
import { TOKENS } from "../../../lib/di/tokens.js";
let AuthController = class AuthController {
    authService;
    constructor(authService) {
        this.authService = authService;
    }
    register = async (req, res, next) => {
        try {
            const user = await this.authService.register(req.body);
            res.status(201).json({
                message: "User created successfully",
                success: true,
                data: {
                    _id: user._id,
                    userName: user.userName,
                    email: user.email,
                    isVerified: user.isVerified,
                },
            });
        }
        catch (error) {
            next(error);
        }
    };
    login = async (req, res, next) => {
        try {
            const { email, password } = req.body;
            const result = await this.authService.login(email, password);
            if ("requiresOtp" in result) {
                res.status(200).json({
                    success: true,
                    message: "OTP verification required",
                    data: result,
                });
                return;
            }
            setAuthCookies(res, result.accessToken, result.refreshToken);
            res.status(200).json({
                success: true,
                message: "Login successful",
            });
        }
        catch (error) {
            next(error);
        }
    };
    refresh = async (req, res, next) => {
        try {
            const refreshToken = req.cookies?.refresh_token;
            const result = await this.authService.refreshSession(refreshToken);
            setAuthCookies(res, result.accessToken, result.refreshToken);
            res.status(200).json({
                success: true,
                message: "Session refreshed successfully",
            });
        }
        catch (error) {
            next(error);
        }
    };
    logout = async (req, res, next) => {
        try {
            const refreshToken = req.cookies?.refresh_token;
            await this.authService.logout(refreshToken);
            clearAuthCookies(res);
            res.status(200).json({
                success: true,
                message: "Logout successful",
            });
        }
        catch (error) {
            next(error);
        }
    };
    verifyAccount = async (req, res, next) => {
        try {
            const { email, code } = req.body;
            await this.authService.verifyAccount(email, code);
            res.status(200).json({
                success: true,
                message: "Account verified successfully",
            });
        }
        catch (error) {
            next(error);
        }
    };
    sendOtp = async (req, res, next) => {
        try {
            const { email } = req.body;
            await this.authService.sendOtp(email);
            res.status(200).json({
                success: true,
                message: "OTP code sent successfully",
            });
        }
        catch (error) {
            next(error);
        }
    };
    resetPassword = async (req, res, next) => {
        try {
            const { email, code, newPassword } = req.body;
            await this.authService.resetPassword(email, code, newPassword);
            res.status(200).json({
                success: true,
                message: "Password reset successfully",
            });
        }
        catch (error) {
            next(error);
        }
    };
    verifyCodeToLogin = async (req, res, next) => {
        try {
            const { email, code } = req.body;
            const result = await this.authService.verifyCodeToLogin(email, code);
            setAuthCookies(res, result.accessToken, result.refreshToken);
            res.status(200).json({
                success: true,
                message: "Login successful",
            });
        }
        catch (error) {
            next(error);
        }
    };
    loginWithGoogle = async (req, res, next) => {
        try {
            const { idToken } = req.body;
            const result = await this.authService.loginWithGoogle(idToken);
            setAuthCookies(res, result.accessToken, result.refreshToken);
            res.status(200).json({
                success: true,
                message: "Google login successful",
            });
        }
        catch (error) {
            next(error);
        }
    };
    sendEnable2StepOtp = async (req, res, next) => {
        try {
            if (!req.user) {
                throw unauthorized;
            }
            const userId = req.user.id;
            await this.authService.sendEnable2StepOtp(userId);
            res.status(200).json({
                success: true,
                message: "Two-step verification code sent successfully",
            });
        }
        catch (error) {
            next(error);
        }
    };
    enable2stepVerification = async (req, res, next) => {
        try {
            if (!req.user) {
                throw unauthorized;
            }
            const { code } = req.body;
            await this.authService.enable2stepVerification(req.user.id, code);
            res.status(200).json({
                success: true,
                message: "Two-step verification enabled successfully",
            });
        }
        catch (error) {
            next(error);
        }
    };
};
AuthController = __decorate([
    injectable(),
    __param(0, inject(TOKENS.AuthService)),
    __metadata("design:paramtypes", [AuthService])
], AuthController);
export { AuthController };
//# sourceMappingURL=auth.controller.js.map