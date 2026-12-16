import { z } from "zod";
import { AppError } from "../error/error.js";
import type { RequestHandler } from "express";

export function validateBody<T extends z.ZodType>(dto: T, body: unknown): z.output<T> {
  const result = z.safeParse(dto, body);

  if (!result.success) {
    const errMessages = result.error.issues.map((issue) => `${issue.path.join(".") || "body"}: ${issue.message}`);

    throw new AppError(errMessages.join(" - "), 400);
  }

  return result.data;
}

export function validateRequestBody<T extends z.ZodType>(schema: T): RequestHandler {
  return (req, res, next) => {
    try {
      req.body = validateBody(schema, req.body);
      next();
    } catch (error) {
      next(error);
    }
  };
}
