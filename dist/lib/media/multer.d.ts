import type { RequestHandler } from "express";
import multer from "multer";
export declare function uploadSingleFile(fieldName: string, allowedTypes?: readonly string[]): RequestHandler;
export declare function uploadFilesArray(fieldName: string, maxCount?: number): RequestHandler;
export declare function uploadFields(fields: multer.Field[]): RequestHandler;
//# sourceMappingURL=multer.d.ts.map