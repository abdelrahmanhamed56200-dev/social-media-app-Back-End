var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
import mongoose from "mongoose";
import { FollowRepository } from "../repository/follow.repository.js";
import { UserRepository } from "../../user/repository/user.repository.js";
import { AppError } from "../../../lib/error/error.js";
import { FollowRequestRepository } from "../repository/follow-request.repository.js";
import { inject, injectable } from "tsyringe";
import { TOKENS } from "../../../lib/di/tokens.js";
let FollowService = class FollowService {
    followRepository;
    followRequestRepository;
    userRepository;
    constructor(followRepository, followRequestRepository, userRepository) {
        this.followRepository = followRepository;
        this.followRequestRepository = followRequestRepository;
        this.userRepository = userRepository;
    }
    async followUser(followerId, followingId) {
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
    async unfollowUser(followerId, followingId) {
        if (!mongoose.isValidObjectId(followingId)) {
            throw new AppError("Invalid user ID", 400);
        }
        const deleted = await this.followRepository.deleteFollow(followerId, followingId);
        if (deleted.deletedCount === 0) {
            throw new AppError("You are not following this user", 404);
        }
        return deleted;
    }
    async getFollowers(userId, page = 1, limit = 20) {
        const user = await this.userRepository.findById(userId);
        if (!user || user.isDeleted) {
            throw new AppError("User not found", 404);
        }
        return this.followRepository.getFollowers(userId, page, limit);
    }
    async getFollowing(userId, page = 1, limit = 20) {
        const user = await this.userRepository.findById(userId);
        if (!user || user.isDeleted) {
            throw new AppError("User not found", 404);
        }
        return this.followRepository.getFollowing(userId, page, limit);
    }
    async getFollowRequests(userId, page = 1, limit = 20) {
        return this.followRequestRepository.getPendingRequests(userId, page, limit);
    }
    async acceptFollowRequest(userId, requestId) {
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
    async rejectFollowRequest(userId, requestId) {
        if (!mongoose.isValidObjectId(requestId)) {
            throw new AppError("Invalid request ID", 400);
        }
        const updatedRequest = await this.followRequestRepository.updateRequestStatus(requestId, userId, "rejected");
        if (!updatedRequest) {
            throw new AppError("Pending follow request not found", 404);
        }
        return updatedRequest;
    }
};
FollowService = __decorate([
    injectable(),
    __param(0, inject(TOKENS.FollowRepository)),
    __param(1, inject(TOKENS.FollowRequestRepository)),
    __param(2, inject(TOKENS.UserRepository)),
    __metadata("design:paramtypes", [FollowRepository,
        FollowRequestRepository,
        UserRepository])
], FollowService);
export { FollowService };
//# sourceMappingURL=follow.service.js.map