import { Router } from "express";
import * as indexDTO from "../auth/dto/index.js";
import { validateRequestBody } from "../../lib/validation/validation.js";
import * as limiter from "../auth/utils/limiter.js";
import { authGuard } from "../../lib/auth/authGuard.js";
import { TOKENS } from "../../lib/di/tokens.js";
import container from "../../lib/di/container.js";
import type { AuthController } from "./controller/auth.controller.js";

const authController = container.resolve<AuthController>(TOKENS.AuthController);

const authRouter = Router();

authRouter.post(
  "/register",
  limiter.registerLimiter,
  validateRequestBody(indexDTO.registerSchema),
  authController.register,
);

authRouter.post("/login", limiter.loginLimiter, validateRequestBody(indexDTO.loginSchema), authController.login);

authRouter.post("/refresh", limiter.refreshLimiter, authController.refresh);

authRouter.post("/logout", limiter.refreshLimiter, authController.logout);

authRouter.patch(
  "/verify-account",
  limiter.otpVerifyLimiter,
  validateRequestBody(indexDTO.verifyAccountSchema),
  authController.verifyAccount,
);

authRouter.post(
  "/send-otp",
  limiter.otpSendLimiter,
  validateRequestBody(indexDTO.sendOtpSchema),
  authController.sendOtp,
);

authRouter.patch(
  "/reset-password",
  limiter.otpVerifyLimiter,
  validateRequestBody(indexDTO.resetPasswordSchema),
  authController.resetPassword,
);

authRouter.post(
  "/verify-to-login",
  limiter.otpVerifyLimiter,
  validateRequestBody(indexDTO.verifyCodeToLoginSchema),
  authController.verifyCodeToLogin,
);

authRouter.post(
  "/login-with-google",
  limiter.loginLimiter,
  validateRequestBody(indexDTO.googleLoginSchema),
  authController.loginWithGoogle,
);

authRouter.post("/enable-2-step-otp", authGuard, limiter.otpSendLimiter, authController.sendEnable2StepOtp);

authRouter.patch(
  "/enable-2-step-verification",
  authGuard,
  limiter.otpVerifyLimiter,
  validateRequestBody(indexDTO.enable2StepVerificationSchema),
  authController.enable2stepVerification,
);

export default authRouter;
