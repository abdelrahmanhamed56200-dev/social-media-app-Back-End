import type { NextFunction, Request, Response } from "express";
import { AppError } from "../error/error.js";
import { verifyAccessToken } from "../../app/auth/utils/token.js";

export function authGuard(req: Request, res: Response, next: NextFunction) {
  try {
    const token = req.cookies?.access_token;

    if (!token) {
      throw new AppError("No access token provided", 401);
    }

    req.user = verifyAccessToken(token);

    next();
  } catch (error) {
    next(error);
  }
}
