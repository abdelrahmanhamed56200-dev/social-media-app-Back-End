import { AbstractRepository } from "../../../lib/db/abstract.repository.js";
import type { IFollowRequest } from "../interface/follow-request.interface.js";
export declare class FollowRequestRepository extends AbstractRepository<IFollowRequest> {
    constructor();
    findRequest(requesterId: string, recipientId: string): Promise<(import("mongoose").Document<unknown, {}, IFollowRequest, {}, import("mongoose").DefaultSchemaOptions> & IFollowRequest & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    } & {
        id: string;
    }) | null>;
    createRequest(requesterId: string, recipientId: string): Promise<import("mongoose").Document<unknown, {}, IFollowRequest, {}, import("mongoose").DefaultSchemaOptions> & IFollowRequest & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    } & {
        id: string;
    }>;
    updateRequestStatus(requestId: string, recipientId: string, status: "accepted" | "rejected"): Promise<(import("mongoose").Document<unknown, {}, IFollowRequest, {}, import("mongoose").DefaultSchemaOptions> & IFollowRequest & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    } & {
        id: string;
    }) | null>;
    getPendingRequests(recipientId: string, page?: number, limit?: number): Promise<(IFollowRequest & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    })[]>;
    resendRejectedRequest(requesterId: string, recipientId: string): Promise<(import("mongoose").Document<unknown, {}, IFollowRequest, {}, import("mongoose").DefaultSchemaOptions> & IFollowRequest & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    } & {
        id: string;
    }) | null>;
    findPendingRequestById(requestId: string, recipientId: string): Promise<(import("mongoose").Document<unknown, {}, IFollowRequest, {}, import("mongoose").DefaultSchemaOptions> & IFollowRequest & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    } & {
        id: string;
    }) | null>;
}
declare const _default: FollowRequestRepository;
export default _default;
//# sourceMappingURL=follow-request.repository.d.ts.map