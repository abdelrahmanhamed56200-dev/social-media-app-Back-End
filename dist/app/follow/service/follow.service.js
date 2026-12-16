import mongoose from "mongoose";
import followRepository from "../repository/follow.repository.js";
import userRepository from "../../user/repository/user.repository.js";
import { AppError } from "../../../lib/error/error.js";
import followRequestRepository from "../repository/follow-request.repository.js";
class FollowService {
    async followUser(followerId, followingId) {
        if (!mongoose.isValidObjectId(followingId)) {
            throw new AppError("Invalid user ID", 400);
        }
        if (followerId === followingId) {
            throw new AppError("You cannot follow yourself", 400);
        }
        const user = await userRepository.findById(followingId);
        if (!user || user.isDeleted) {
            throw new AppError("User not found", 404);
        }
        const existingFollow = await followRepository.findFollow(followerId, followingId);
        if (existingFollow) {
            throw new AppError("You are already following this user", 409);
        }
        if (!user.isPrivate) {
            return followRepository.createFollow(followerId, followingId);
        }
        const existingRequest = await followRequestRepository.findRequest(followerId, followingId);
        if (existingRequest?.status === "pending") {
            throw new AppError("Follow request already sent", 409);
        }
        if (existingRequest?.status === "accepted") {
            throw new AppError("You are already following this user", 409);
        }
        if (existingRequest?.status === "rejected") {
            return followRequestRepository.resendRejectedRequest(followerId, followingId);
        }
        return followRequestRepository.createRequest(followerId, followingId);
    }
    async unfollowUser(followerId, followingId) {
        if (!mongoose.isValidObjectId(followingId)) {
            throw new AppError("Invalid user ID", 400);
        }
        const deleted = await followRepository.deleteFollow(followerId, followingId);
        if (deleted.deletedCount === 0) {
            throw new AppError("You are not following this user", 404);
        }
        return deleted;
    }
    async getFollowers(userId, page = 1, limit = 20) {
        const user = await userRepository.findById(userId);
        if (!user || user.isDeleted) {
            throw new AppError("User not found", 404);
        }
        return followRepository.getFollowers(userId, page, limit);
    }
    async getFollowing(userId, page = 1, limit = 20) {
        const user = await userRepository.findById(userId);
        if (!user || user.isDeleted) {
            throw new AppError("User not found", 404);
        }
        return followRepository.getFollowing(userId, page, limit);
    }
    async getFollowRequests(userId, page = 1, limit = 20) {
        return followRequestRepository.getPendingRequests(userId, page, limit);
    }
    async acceptFollowRequest(userId, requestId) {
        if (!mongoose.isValidObjectId(requestId)) {
            throw new AppError("Invalid request ID", 400);
        }
        const request = await followRequestRepository.findPendingRequestById(requestId, userId);
        if (!request) {
            throw new AppError("Pending follow request not found", 404);
        }
        const existingFollow = await followRepository.findFollow(request.requester.toString(), userId);
        if (!existingFollow) {
            await followRepository.createFollow(request.requester.toString(), userId);
        }
        const updatedRequest = await followRequestRepository.updateRequestStatus(requestId, userId, "accepted");
        if (!updatedRequest) {
            if (!existingFollow) {
                await followRepository.deleteFollow(request.requester.toString(), userId);
            }
            throw new AppError("Follow request is no longer pending", 409);
        }
        return updatedRequest;
    }
    async rejectFollowRequest(userId, requestId) {
        if (!mongoose.isValidObjectId(requestId)) {
            throw new AppError("Invalid request ID", 400);
        }
        const updatedRequest = await followRequestRepository.updateRequestStatus(requestId, userId, "rejected");
        if (!updatedRequest) {
            throw new AppError("Pending follow request not found", 404);
        }
        return updatedRequest;
    }
}
export default new FollowService();
//# sourceMappingURL=follow.service.js.map