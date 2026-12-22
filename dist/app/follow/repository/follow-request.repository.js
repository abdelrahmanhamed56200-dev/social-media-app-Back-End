var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
import { AbstractRepository } from "../../../lib/db/abstract.repository.js";
import { FollowRequest } from "../model/follow-request.model.js";
import { injectable } from "tsyringe";
let FollowRequestRepository = class FollowRequestRepository extends AbstractRepository {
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
};
FollowRequestRepository = __decorate([
    injectable(),
    __metadata("design:paramtypes", [])
], FollowRequestRepository);
export { FollowRequestRepository };
//# sourceMappingURL=follow-request.repository.js.map