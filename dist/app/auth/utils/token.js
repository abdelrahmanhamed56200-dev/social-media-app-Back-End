import jwt, {} from "jsonwebtoken";
import { randomUUID, createHash } from "node:crypto";
import { env } from "../../../lib/config/env.js";
export function generateAccessToken(user) {
    return jwt.sign({
        id: user._id.toString(),
        userName: user.userName,
        type: "access",
    }, env.jwt.secret, { expiresIn: "15m" });
}
export function generateRefreshToken(user) {
    return jwt.sign({
        id: user._id.toString(),
        jti: randomUUID(),
        type: "refresh",
    }, env.jwt.refreshSecret, { expiresIn: "7d" });
}
export function verifyAccessToken(token) {
    const payload = jwt.verify(token, env.jwt.secret);
    if (typeof payload === "string" ||
        payload.type !== "access" ||
        typeof payload.id !== "string" ||
        typeof payload.userName !== "string") {
        throw new Error("Invalid access token");
    }
    return payload;
}
export function verifyRefreshToken(token) {
    const payload = jwt.verify(token, env.jwt.refreshSecret);
    if (typeof payload === "string" ||
        payload.type !== "refresh" ||
        typeof payload.id !== "string" ||
        typeof payload.jti !== "string") {
        throw new Error("Invalid refresh token");
    }
    return payload;
}
export function hashRefreshToken(token) {
    return createHash("sha256").update(token).digest("hex");
}
export function generateTokenFamilyId() {
    return randomUUID();
}
//# sourceMappingURL=token.js.map