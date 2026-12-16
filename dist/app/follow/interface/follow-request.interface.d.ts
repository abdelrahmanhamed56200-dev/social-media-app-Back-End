import type { Types } from "mongoose";
export type FollowRequestStatus = "pending" | "accepted" | "rejected";
export interface IFollowRequest {
    requester: Types.ObjectId;
    recipient: Types.ObjectId;
    status: FollowRequestStatus;
}
//# sourceMappingURL=follow-request.interface.d.ts.map