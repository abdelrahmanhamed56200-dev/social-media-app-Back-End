import { z } from "zod";
import { Gender } from "../../../lib/enum/enum.js";
export const registerSchema = z.object({
    userName: z.string().trim().min(2).max(20),
    email: z.email().trim().toLowerCase(),
    password: z.string().min(8),
    phoneNumber: z.string().optional(),
    gender: z.enum(Gender).optional(),
});
export const loginSchema = z.object({
    email: z.email().trim().toLowerCase(),
    password: z.string().min(1),
});
export const sendOtpSchema = z.object({
    email: z.email().trim().toLowerCase(),
});
export const verifyAccountSchema = z.object({
    email: z.email().trim().toLowerCase(),
    code: z.string().length(6),
});
export const resetPasswordSchema = z.object({
    email: z.email().trim().toLowerCase(),
    code: z.string().regex(/^\d{6}$/, "OTP must be 6 digits"),
    newPassword: z.string().min(8),
});
export const verifyCodeToLoginSchema = z.object({
    email: z.email().trim().toLowerCase(),
    code: z.string().regex(/^\d{6}$/, "OTP must be 6 digits"),
});
export const enable2StepVerificationSchema = z.object({
    code: z.string().regex(/^\d{6}$/, "OTP must be 6 digits"),
});
export const googleLoginSchema = z.object({
    idToken: z.string().min(1),
});
//# sourceMappingURL=auth.schema.js.map