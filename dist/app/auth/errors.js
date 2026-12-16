import { AppError } from "../../lib/error/error.js";
export const otpExpired = new AppError("OTP expired, please resend OTP", 400);
export const invalidCode = new AppError("Invalid verification code", 400);
export const invalidPassword = new AppError("Invalid password", 401);
export const towStepVerificationIsAlreadyEnabled = new AppError("2-Step Verification is already enabled", 400);
export const accountPermanentlyLocked = new AppError("Account permanently locked. Contact support.", 403);
export const invalidEmailOrPassword = new AppError("Invalid email or password", 401);
export const couldNotCreateSession = new AppError("Could not create session", 500);
export const notAvailableForThisLoginMethod = new AppError("Password reset is not available for this login method", 400);
export const accountUnavailable = new AppError("Account unavailable", 403);
export const refreshTokenRequired = new AppError("Refresh token required", 401);
export const invalidOrExpiredRefreshToken = new AppError("Invalid or expired refresh token", 401);
export const logInAgain = new AppError("Session changed. Please log in again.", 401);
export const googleAccountUnavailable = new AppError("Google account email is unavailable", 400);
export const unauthorized = new Error("Unauthorized");
//# sourceMappingURL=errors.js.map