import mongoose from "mongoose";
import { FollowRepository } from "../repository/follow.repository.js";
import { UserRepository } from "../../user/repository/user.repository.js";
import { AppError } from "../../../lib/error/error.js";
import { FollowRequestRepository } from "../repository/follow-request.repository.js";
import { inject, injectable } from "tsyringe";
import { TOKENS } from "../../../lib/di/tokens.js";

@injectable()
export class FollowService {
  constructor(
    @inject(TOKENS.FollowRepository) private readonly followRepository: FollowRepository,
    @inject(TOKENS.FollowRequestRepository) private readonly followRequestRepository: FollowRequestRepository,
    @inject(TOKENS.UserRepository) private readonly userRepository: UserRepository,
  ) {}
  async followUser(followerId: string, followingId: string) {
    if (!mongoose.isValidObjectId(followingId)) {
      throw new AppError("Invalid user ID", 400);
    }

    if (followerId === followingId) {
      throw new AppError("You cannot follow yourself", 400);
    }

    const user = await this.userRepository.findById(followingId);

    if (!user || user.isDeleted) {
      throw new AppError("User not found", 404);
    }

    const existingFollow = await this.followRepository.findFollow(followerId, followingId);

    if (existingFollow) {
      throw new AppError("You are already following this user", 409);
    }

    if (!user.isPrivate) {
      return this.followRepository.createFollow(followerId, followingId);
    }

    const existingRequest = await this.followRequestRepository.findRequest(followerId, followingId);

    if (existingRequest?.status === "pending") {
      throw new AppError("Follow request already sent", 409);
    }

    if (existingRequest?.status === "accepted") {
      throw new AppError("You are already following this user", 409);
    }

    if (existingRequest?.status === "rejected") {
      return this.followRequestRepository.resendRejectedRequest(followerId, followingId);
    }

    return this.followRequestRepository.createRequest(followerId, followingId);
  }

  async unfollowUser(followerId: string, followingId: string) {
    if (!mongoose.isValidObjectId(followingId)) {
      throw new AppError("Invalid user ID", 400);
    }

    const deleted = await this.followRepository.deleteFollow(followerId, followingId);

    if (deleted.deletedCount === 0) {
      throw new AppError("You are not following this user", 404);
    }

    return deleted;
  }

  async getFollowers(userId: string, page = 1, limit = 20) {
    const user = await this.userRepository.findById(userId);

    if (!user || user.isDeleted) {
      throw new AppError("User not found", 404);
    }

    return this.followRepository.getFollowers(userId, page, limit);
  }

  async getFollowing(userId: string, page = 1, limit = 20) {
    const user = await this.userRepository.findById(userId);

    if (!user || user.isDeleted) {
      throw new AppError("User not found", 404);
    }

    return this.followRepository.getFollowing(userId, page, limit);
  }

  async getFollowRequests(userId: string, page = 1, limit = 20) {
    return this.followRequestRepository.getPendingRequests(userId, page, limit);
  }

  async acceptFollowRequest(userId: string, requestId: string) {
    if (!mongoose.isValidObjectId(requestId)) {
      throw new AppError("Invalid request ID", 400);
    }

    const request = await this.followRequestRepository.findPendingRequestById(requestId, userId);

    if (!request) {
      throw new AppError("Pending follow request not found", 404);
    }

    const existingFollow = await this.followRepository.findFollow(request.requester.toString(), userId);

    if (!existingFollow) {
      await this.followRepository.createFollow(request.requester.toString(), userId);
    }

    const updatedRequest = await this.followRequestRepository.updateRequestStatus(requestId, userId, "accepted");

    if (!updatedRequest) {
      if (!existingFollow) {
        await this.followRepository.deleteFollow(request.requester.toString(), userId);
      }

      throw new AppError("Follow request is no longer pending", 409);
    }

    return updatedRequest;
  }

  async rejectFollowRequest(userId: string, requestId: string) {
    if (!mongoose.isValidObjectId(requestId)) {
      throw new AppError("Invalid request ID", 400);
    }

    const updatedRequest = await this.followRequestRepository.updateRequestStatus(requestId, userId, "rejected");

    if (!updatedRequest) {
      throw new AppError("Pending follow request not found", 404);
    }

    return updatedRequest;
  }
}
