import { AppError } from "../error/error.js";
import { verifyAccessToken } from "../../app/auth/utils/token.js";
export function authGuard(req, res, next) {
    try {
        const token = req.cookies?.access_token;
        if (!token) {
            throw new AppError("No access token provided", 401);
        }
        req.user = verifyAccessToken(token);
        next();
    }
    catch (error) {
        next(error);
    }
}
//# sourceMappingURL=authGuard.js.map