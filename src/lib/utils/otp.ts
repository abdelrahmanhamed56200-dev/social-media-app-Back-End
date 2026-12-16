import crypto from "node:crypto";
export function generateOTPCode(): string {
  return crypto.randomInt(100000, 1_000_000).toString();
}
