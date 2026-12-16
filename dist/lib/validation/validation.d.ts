import { z } from "zod";
import type { RequestHandler } from "express";
export declare function validateBody<T extends z.ZodType>(dto: T, body: unknown): z.output<T>;
export declare function validateRequestBody<T extends z.ZodType>(schema: T): RequestHandler;
//# sourceMappingURL=validation.d.ts.map