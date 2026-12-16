import { type JwtPayload } from "jsonwebtoken";
interface AuthTokenUser {
    _id: {
        toString(): string;
    };
    userName: string;
}
interface AuthTokenPayload extends JwtPayload {
    id: string;
    userName?: string;
    type: "access" | "refresh";
    jti?: string;
}
export interface AccessTokenPayload extends JwtPayload {
    id: string;
    userName: string;
    type: "access";
}
export declare function generateAccessToken(user: AuthTokenUser): string;
export declare function generateRefreshToken(user: AuthTokenUser): string;
export declare function verifyAccessToken(token: string): AccessTokenPayload;
export declare function verifyRefreshToken(token: string): AuthTokenPayload;
export declare function hashRefreshToken(token: string): string;
export declare function generateTokenFamilyId(): string;
export {};
//# sourceMappingURL=token.d.ts.map