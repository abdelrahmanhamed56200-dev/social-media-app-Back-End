import type { NextFunction, Request, Response } from "express";
import type { AppError } from "./error.js";
export declare function globalErrorHandler(err: AppError, req: Request, res: Response, _next: NextFunction): Response<any, Record<string, any>>;
//# sourceMappingURL=error.handler.d.ts.map