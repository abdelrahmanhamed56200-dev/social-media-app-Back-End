import rateLimit from "express-rate-limit";
import { AppError } from "../../../lib/error/error.js";
import { toMs } from "../../../pkg/utils/time.js";
function createLimiter(limit, windowMinutes) {
    return rateLimit({
        limit,
        windowMs: toMs(windowMinutes, "minutes"),
        standardHeaders: "draft-8",
        legacyHeaders: false,
        handler: (req, res, next) => {
            next(new AppError("Too many requests. Please try again later.", 429));
        },
    });
}
export const registerLimiter = createLimiter(5, 15);
export const loginLimiter = createLimiter(10, 15);
export const otpSendLimiter = createLimiter(3, 10);
export const otpVerifyLimiter = createLimiter(5, 10);
export const refreshLimiter = createLimiter(10, 1);
//# sourceMappingURL=limiter.js.map