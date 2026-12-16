import type { Types } from "mongoose";
export type RefreshSessionStatus = "active" | "rotated" | "revoked";
export interface IRefreshSession {
    userId: Types.ObjectId;
    tokenHash: string;
    jti: string;
    familyId: string;
    deviceInfo?: string;
    status: RefreshSessionStatus;
    expiresAt: Date;
    replacedBy?: Types.ObjectId;
}
//# sourceMappingURL=refresh-session.interface.d.ts.map