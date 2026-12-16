import { fileTypeFromBuffer } from "file-type";
import { AppError } from "../error/error.js";
import { readFileSync, unlinkSync } from "node:fs";
export const allowedFields = {
    images: ["image/png", "image/jpeg"],
    files: ["application/pdf", "application/msword"],
    videos: ["video/mp4"],
    audios: ["audio/mp3"],
};
export const fileValidation = (allowedTypes = allowedFields.images) => async (req, _res, next) => {
    const file = req.file;
    if (!file) {
        return next(new AppError("file is required", 400));
    }
    try {
        if (file.size > 5 * 1024 * 1024) {
            throw new AppError("exceeded size allowed", 400);
        }
        const buffer = readFileSync(file.path);
        const type = await fileTypeFromBuffer(buffer);
        if (!type || !allowedTypes.includes(type.mime)) {
            unlinkSync(file.path);
            return next(new AppError("Invalid file type", 400));
        }
        return next();
    }
    catch (error) {
        return next(error);
    }
};
//# sourceMappingURL=file.validation.js.map