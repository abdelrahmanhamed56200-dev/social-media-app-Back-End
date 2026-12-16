import type { AccessTokenPayload } from "../../app/auth/utils/token.js";
declare module "express-serve-static-core" {
    interface Request {
        user?: AccessTokenPayload;
    }
}
//# sourceMappingURL=request.interface.d.ts.map