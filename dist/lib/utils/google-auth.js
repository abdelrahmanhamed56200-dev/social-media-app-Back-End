import { OAuth2Client } from "google-auth-library";
import { AppError } from "../error/error.js";
import { env } from "../config/env.js";
const client = new OAuth2Client();
export async function verifyGoogleToken(idToken) {
    try {
        const audience = env.google.webClientId;
        if (!audience) {
            throw new AppError("Google Client ID is missing", 500);
        }
        const ticket = await client.verifyIdToken({
            idToken,
            audience,
        });
        return ticket.getPayload();
    }
    catch (error) {
        throw new AppError("invalid google token", 403);
    }
}
//# sourceMappingURL=google-auth.js.map