import type { Gender } from "../../../lib/enum/enum.js";
export interface RegisterDto {
    userName: string;
    email: string;
    password: string;
    phoneNumber?: string;
    gender?: Gender;
}
export interface LoginDto {
    email: string;
    password: string;
}
export interface SendOtpDto {
    email: string;
}
export interface VerifyAccountDto {
    email: string;
    code: string;
}
export * from "./auth.schema.js";
//# sourceMappingURL=index.d.ts.map