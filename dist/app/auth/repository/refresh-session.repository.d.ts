import type { IRefreshSession } from "../interface/refresh-session.interface.js";
import mongoose from "mongoose";
export declare class RefreshSessionRepository {
    createSession(data: IRefreshSession): Promise<mongoose.Document<unknown, {}, IRefreshSession, {}, mongoose.DefaultSchemaOptions> & IRefreshSession & {
        _id: mongoose.Types.ObjectId;
    } & {
        __v: number;
    } & {
        id: string;
    }>;
    findByJti(jti: string): Promise<(mongoose.Document<unknown, {}, IRefreshSession, {}, mongoose.DefaultSchemaOptions> & IRefreshSession & {
        _id: mongoose.Types.ObjectId;
    } & {
        __v: number;
    } & {
        id: string;
    }) | null>;
    findActiveSession(jti: string): Promise<(mongoose.Document<unknown, {}, IRefreshSession, {}, mongoose.DefaultSchemaOptions> & IRefreshSession & {
        _id: mongoose.Types.ObjectId;
    } & {
        __v: number;
    } & {
        id: string;
    }) | null>;
    revokeSession(sessionId: string): Promise<(mongoose.Document<unknown, {}, IRefreshSession, {}, mongoose.DefaultSchemaOptions> & IRefreshSession & {
        _id: mongoose.Types.ObjectId;
    } & {
        __v: number;
    } & {
        id: string;
    }) | null>;
    revokeFamily(familyId: string): Promise<mongoose.UpdateWriteOpResult>;
    revokeAllUserSessions(userId: string): Promise<mongoose.UpdateWriteOpResult>;
    rotateSession(sessionId: string, newSession: IRefreshSession): Promise<null>;
}
declare const _default: RefreshSessionRepository;
export default _default;
//# sourceMappingURL=refresh-session.repository.d.ts.map