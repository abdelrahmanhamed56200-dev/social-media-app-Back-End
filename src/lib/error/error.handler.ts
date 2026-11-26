import type { NextFunction, Request, Response } from "express";
import type { AppError } from "./error.js";

export function globalErrorHandler(err: AppError, req: Request, res: Response, _next: NextFunction) {
  console.error("Global Error:", err);

  if (err.isOperational) {
    return res.status(err.statusCode).json({
      message: err.message,
      success: false,
      stack: err.stack,
    });
  }
  return res.status(500).json({
    error: "Something went wrong",
    success: false,
  });
}
