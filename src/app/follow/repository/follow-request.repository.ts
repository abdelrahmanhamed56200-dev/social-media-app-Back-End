import { AbstractRepository } from "../../../lib/db/abstract.repository.js";
import { FollowRequest } from "../model/follow-request.model.js";
import type { IFollowRequest } from "../interface/follow-request.interface.js";
import { injectable } from "tsyringe";

@injectable()
export class FollowRequestRepository extends AbstractRepository<IFollowRequest> {
  constructor() {
    super(FollowRequest);
  }

  async findRequest(requesterId: string, recipientId: string) {
    return FollowRequest.findOne({
      requester: requesterId,
      recipient: recipientId,
    });
  }

  async createRequest(requesterId: string, recipientId: string) {
    return FollowRequest.create({
      requester: requesterId,
      recipient: recipientId,
      status: "pending",
    });
  }

  async updateRequestStatus(requestId: string, recipientId: string, status: "accepted" | "rejected") {
    return FollowRequest.findOneAndUpdate(
      {
        _id: requestId,
        recipient: recipientId,
        status: "pending",
      },
      { $set: { status } },
      { new: true, runValidators: true },
    );
  }

  async getPendingRequests(recipientId: string, page = 1, limit = 20) {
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

  async resendRejectedRequest(requesterId: string, recipientId: string) {
    return FollowRequest.findOneAndUpdate(
      {
        requester: requesterId,
        recipient: recipientId,
        status: "rejected",
      },
      {
        $set: { status: "pending" },
      },
      { new: true, runValidators: true },
    );
  }
  async findPendingRequestById(requestId: string, recipientId: string) {
    return FollowRequest.findOne({
      _id: requestId,
      recipient: recipientId,
      status: "pending",
    });
  }
}
