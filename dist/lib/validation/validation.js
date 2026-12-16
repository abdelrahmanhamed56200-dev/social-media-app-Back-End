import { z } from "zod";
import { AppError } from "../error/error.js";
export function validateBody(dto, body) {
    const result = z.safeParse(dto, body);
    if (!result.success) {
        const errMessages = result.error.issues.map((issue) => `${issue.path.join(".") || "body"}: ${issue.message}`);
        throw new AppError(errMessages.join(" - "), 400);
    }
    return result.data;
}
export function validateRequestBody(schema) {
    return (req, res, next) => {
        try {
            req.body = validateBody(schema, req.body);
            next();
        }
        catch (error) {
            next(error);
        }
    };
}
//# sourceMappingURL=validation.js.map