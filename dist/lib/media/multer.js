import crypto from "node:crypto";
import multer, { diskStorage } from "multer";
import { AppError } from "../error/error.js";
import { allowedFields } from "./file.validation.js";
function multerUpload(allowedTypes = allowedFields.images) {
    const fileFilter = (_req, file, cb) => {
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
export function uploadSingleFile(fieldName, allowedTypes = allowedFields.images) {
    return multerUpload(allowedTypes).single(fieldName);
}
export function uploadFilesArray(fieldName, maxCount) {
    return multerUpload().array(fieldName, maxCount);
}
export function uploadFields(fields) {
    return multerUpload().fields(fields);
}
//# sourceMappingURL=multer.js.map