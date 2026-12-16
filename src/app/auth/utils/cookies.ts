import type { Response } from "express";
import { toMs } from "../../../pkg/utils/time.js";

const cookieOptions = {
  httpOnly: true,
  secure: process.env.NODE_ENV === "production",
  sameSite: "lax" as const,
  path: "/",
};

export function setAuthCookies(res: Response, accessToken: string, refreshToken: string): void {
  res.cookie("access_token", accessToken, {
    ...cookieOptions,
    maxAge: toMs(15, "minutes"),
  });

  res.cookie("refresh_token", refreshToken, {
    ...cookieOptions,
    maxAge: toMs(7, "days"),
  });
}

export function clearAuthCookies(res: Response): void {
  res.clearCookie("access_token", cookieOptions);
  res.clearCookie("refresh_token", cookieOptions);
}
