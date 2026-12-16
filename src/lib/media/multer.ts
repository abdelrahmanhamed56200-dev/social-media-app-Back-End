import crypto from "node:crypto";
import type { RequestHandler } from "express";
import multer, { diskStorage } from "multer";
import { AppError } from "../error/error.js";
import { allowedFields } from "./file.validation.js";

function multerUpload(allowedTypes: readonly string[] = allowedFields.images): multer.Multer {
  const fileFilter: NonNullable<multer.Options["fileFilter"]> = (_req, file, cb) => {
    if (!allowedTypes.includes(file.mimetype)) {
      return cb(new AppError("invalid file format", 400));
    }

    cb(null, true);
  };

  return multer({
    fileFilter,
    storage: diskStorage({
      //   destination: "uploads",
      //   filename: (_req, file, cb) => {
      //     cb(null, `${crypto.randomUUID()}-${file.originalname}`);
      //   },
    }),
  });
}

export function uploadSingleFile(
  fieldName: string,
  allowedTypes: readonly string[] = allowedFields.images,
): RequestHandler {
  return multerUpload(allowedTypes).single(fieldName);
}

export function uploadFilesArray(fieldName: string, maxCount?: number): RequestHandler {
  return multerUpload().array(fieldName, maxCount);
}

export function uploadFields(fields: multer.Field[]): RequestHandler {
  return multerUpload().fields(fields);
}
