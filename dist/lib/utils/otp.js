import crypto from "node:crypto";
export function generateOTPCode() {
    return crypto.randomInt(100000, 1_000_000).toString();
}
//# sourceMappingURL=otp.js.map