import { AbstractRepository } from "../../../lib/db/abstract.repository.js";
import { FollowRequest } from "../model/follow-request.model.js";
export class FollowRequestRepository extends AbstractRepository {
    constructor() {
        super(FollowRequest);
    }
    async findRequest(requesterId, recipientId) {
        return FollowRequest.findOne({
            requester: requesterId,
            recipient: recipientId,
        });
    }
    async createRequest(requesterId, recipientId) {
        return FollowRequest.create({
            requester: requesterId,
            recipient: recipientId,
            status: "pending",
        });
    }
    async updateRequestStatus(requestId, recipientId, status) {
        return FollowRequest.findOneAndUpdate({
            _id: requestId,
            recipient: recipientId,
            status: "pending",
        }, { $set: { status } }, { new: true, runValidators: true });
    }
    async getPendingRequests(recipientId, page = 1, limit = 20) {
        return FollowRequest.find({
            recipient: recipientId,
            status: "pending",
        })
            .populate("requester", "userName")
            .sort({ createdAt: -1 })
            .skip((page - 1) * limit)
            .limit(limit)
            .lean();
    }
    async resendRejectedRequest(requesterId, recipientId) {
        return FollowRequest.findOneAndUpdate({
            requester: requesterId,
            recipient: recipientId,
            status: "rejected",
        }, {
            $set: { status: "pending" },
        }, { new: true, runValidators: true });
    }
    async findPendingRequestById(requestId, recipientId) {
        return FollowRequest.findOne({
            _id: requestId,
            recipient: recipientId,
            status: "pending",
        });
    }
}
export default new FollowRequestRepository();
//# sourceMappingURL=follow-request.repository.js.map