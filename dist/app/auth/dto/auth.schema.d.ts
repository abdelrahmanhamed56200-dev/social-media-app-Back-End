import { z } from "zod";
import { Gender } from "../../../lib/enum/enum.js";
export declare const registerSchema: z.ZodObject<{
    userName: z.ZodString;
    email: z.ZodEmail;
    password: z.ZodString;
    phoneNumber: z.ZodOptional<z.ZodString>;
    gender: z.ZodOptional<z.ZodEnum<typeof Gender>>;
}, z.core.$strip>;
export declare const loginSchema: z.ZodObject<{
    email: z.ZodEmail;
    password: z.ZodString;
}, z.core.$strip>;
export declare const sendOtpSchema: z.ZodObject<{
    email: z.ZodEmail;
}, z.core.$strip>;
export declare const verifyAccountSchema: z.ZodObject<{
    email: z.ZodEmail;
    code: z.ZodString;
}, z.core.$strip>;
export declare const resetPasswordSchema: z.ZodObject<{
    email: z.ZodEmail;
    code: z.ZodString;
    newPassword: z.ZodString;
}, z.core.$strip>;
export declare const verifyCodeToLoginSchema: z.ZodObject<{
    email: z.ZodEmail;
    code: z.ZodString;
}, z.core.$strip>;
export declare const enable2StepVerificationSchema: z.ZodObject<{
    code: z.ZodString;
}, z.core.$strip>;
export declare const googleLoginSchema: z.ZodObject<{
    idToken: z.ZodString;
}, z.core.$strip>;
//# sourceMappingURL=auth.schema.d.ts.map