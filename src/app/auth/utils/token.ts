import jwt, { type JwtPayload } from "jsonwebtoken";
import { randomUUID, createHash } from "node:crypto";
import { env } from "../../../lib/config/env.js";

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

export function generateAccessToken(user: AuthTokenUser): string {
  return jwt.sign(
    {
      id: user._id.toString(),
      userName: user.userName,
      type: "access",
    },
    env.jwt.secret,
    { expiresIn: "15m" },
  );
}

export function generateRefreshToken(user: AuthTokenUser): string {
  return jwt.sign(
    {
      id: user._id.toString(),
      jti: randomUUID(),
      type: "refresh",
    },
    env.jwt.refreshSecret,
    { expiresIn: "7d" },
  );
}

export function verifyAccessToken(token: string): AccessTokenPayload {
  const payload = jwt.verify(token, env.jwt.secret);

  if (
    typeof payload === "string" ||
    payload.type !== "access" ||
    typeof payload.id !== "string" ||
    typeof payload.userName !== "string"
  ) {
    throw new Error("Invalid access token");
  }

  return payload as AccessTokenPayload;
}

export function verifyRefreshToken(token: string): AuthTokenPayload {
  const payload = jwt.verify(token, env.jwt.refreshSecret);

  if (
    typeof payload === "string" ||
    payload.type !== "refresh" ||
    typeof payload.id !== "string" ||
    typeof payload.jti !== "string"
  ) {
    throw new Error("Invalid refresh token");
  }

  return payload as AuthTokenPayload;
}

export function hashRefreshToken(token: string): string {
  return createHash("sha256").update(token).digest("hex");
}

export function generateTokenFamilyId(): string {
  return randomUUID();
}
