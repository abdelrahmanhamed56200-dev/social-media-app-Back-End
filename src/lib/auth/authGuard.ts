import type { NextFunction, Request, Response } from "express";
import { AppError } from "../error/error.js";
import { verifyAccessToken } from "../../app/auth/utils/token.js";
import { unauthorized } from "../../app/auth/errors.js";
import { env } from "../config/env.js";
import jwt, { type JwtPayload } from "jsonwebtoken";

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

export const graphQLAuthGuard = (context: any) => {
  const authorization = context.headers.authorization;
  if (!authorization) throw unauthorized;
  const token = authorization?.split(" ")[1];
  if (!token) throw unauthorized;
  const payload = jwt.verify(token, env.jwt.secret) as JwtPayload;
  return payload;
};
