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
import { UserRepository } from "../repository/user.repository.js";
import { userNotExist } from "../errors.js";
import { FollowRepository } from "../../follow/repository/follow.repository.js";
import { AppError } from "../../../lib/error/error.js";
// import type { ICloudProvider } from "../../../pkg/cloud/cloud.interface.js";
// import { s3CloudProvider } from "../../../lib/cloud/init.js";
import fs from "node:fs";
import { inject, injectable } from "tsyringe";
import { TOKENS } from "../../../lib/di/tokens.js";
import crypto from "crypto";
let UserService = class UserService {
    s3CloudProvider;
    cacheProvider;
    userRepository;
    groupRepository;
    followRepository;
    friendRequestRepository;
    friendListRepository;
    blockListRepository;
    messageRepository;
    constructor(s3CloudProvider, cacheProvider, userRepository, groupRepository, followRepository, friendRequestRepository, friendListRepository, blockListRepository, messageRepository) {
        this.s3CloudProvider = s3CloudProvider;
        this.cacheProvider = cacheProvider;
        this.userRepository = userRepository;
        this.groupRepository = groupRepository;
        this.followRepository = followRepository;
        this.friendRequestRepository = friendRequestRepository;
        this.friendListRepository = friendListRepository;
        this.blockListRepository = blockListRepository;
        this.messageRepository = messageRepository;
    }
    getProfile = async (userId) => {
        const user = await this.userRepository.findProfileById(userId);
        if (!user) {
            throw userNotExist;
        }
        return user;
    };
    updateProfile = async (userId, data) => {
        const updatedUser = await this.userRepository.updateProfile(userId, data);
        if (!updatedUser) {
            throw userNotExist;
        }
        return updatedUser;
    };
    updatePrivacy = async (userId, isPrivate) => {
        const user = await this.userRepository.updatePrivacy(userId, isPrivate);
        if (!user) {
            throw userNotExist;
        }
        return {
            isPrivate: user.isPrivate,
        };
    };
    searchUsers = async (search, currentUserId, page = 1, limit = 20) => {
        const normalizedSearch = search.trim();
        if (normalizedSearch.length < 2) {
            throw new AppError("Search query must be at least 2 characters", 400);
        }
        const safePage = Math.max(1, page);
        const safeLimit = Math.min(50, Math.max(1, limit));
        return this.userRepository.searchUsers(normalizedSearch, currentUserId, safePage, safeLimit);
    };
    getSuggestions = async (currentUserId, limit = 10) => {
        const safeLimit = Math.min(50, Math.max(1, limit));
        const followingIds = await this.followRepository.getFollowingIds(currentUserId);
        const excludedIds = [currentUserId, ...followingIds.map((id) => id.toString())];
        return this.userRepository.getSuggestions(excludedIds, safeLimit);
    };
    uploadProfilePicture = async (file, userId) => {
        file.buffer = fs.readFileSync(file.path);
        const key = await this.s3CloudProvider.uploadFile(file, `users/${userId}/profilePicture`);
        await this.userRepository.update({ _id: userId }, { profilePicturePath: key });
    };
    generatePresignedUrl = async (file, userId) => {
        return await this.s3CloudProvider.generatePresignedUrl(file, `users/${userId}`);
    };
    deleteProfilePicture = async (userId) => {
        const user = await this.userRepository.findById(userId);
        if (!user?.profilePicturePath) {
            throw new AppError("User does not have a profile picture", 404);
        }
        await this.s3CloudProvider.deleteFile(user.profilePicturePath);
        await this.userRepository.update({ _id: userId }, { $unset: { profilePicturePath: "" } });
    };
    createFriendRequest = async (userId, receiverId) => {
        if (userId === receiverId)
            throw new AppError("You cannot send a friend request to yourself", 400);
        const key = `friends:${userId}`;
        const isFriend = await this.cacheProvider.sIsMember(key, receiverId);
        if (isFriend)
            throw new AppError("You are already friends", 400);
        const isBlocked = await this.blockListRepository.getOne({
            $or: [
                { userId: userId, blockedUserId: receiverId },
                { userId: receiverId, blockedUserId: userId },
            ],
        });
        if (isBlocked)
            throw new AppError("You have blocked this user", 403);
        const requestExist = await this.friendRequestRepository.getOne({
            $or: [
                { senderId: userId, receiverId: receiverId },
                { senderId: receiverId, receiverId: userId },
            ],
        });
        if (requestExist)
            throw new AppError("Friend request already sent", 400);
        await this.friendRequestRepository.create({
            senderId: userId,
            receiverId: receiverId,
        });
    };
    acceptRequest = async (userId, requestId) => {
        const friendRequest = await this.friendRequestRepository.getOne({ _id: requestId });
        if (!friendRequest)
            throw new AppError("Friend request not found", 404);
        if (friendRequest.receiverId.toString() !== userId)
            throw new AppError("You are not authorized to accept this request", 403);
        await this.friendRequestRepository.delete({ _id: requestId });
        await this.friendListRepository.create({ userId: userId, friendId: friendRequest.senderId });
        const key1 = `friends:${userId}`;
        const key2 = `friends:${friendRequest.senderId.toString()}`;
        await this.cacheProvider.sAdd(key1, friendRequest.senderId.toString());
        await this.cacheProvider.sAdd(key2, userId);
    };
    rejectRequest = async (userId, requestId) => {
        const friendRequest = await this.friendRequestRepository.getOne({ _id: requestId });
        if (!friendRequest)
            throw new AppError("Friend request not found", 404);
        if (friendRequest.receiverId.toString() !== userId)
            throw new AppError("You are not authorized to reject this request", 403);
        await this.friendRequestRepository.delete({ _id: requestId });
    };
    blockUser = async (userId, blockedUserId) => {
        if (userId === blockedUserId)
            throw new AppError("You cannot block yourself", 403);
        await this.blockListRepository.create({ userId: userId, blockedUserId: blockedUserId });
        await this.friendListRepository.delete({
            $or: [
                { userId: userId, friendId: blockedUserId },
                { userId: blockedUserId, friendId: userId },
            ],
        });
        const key1 = `friends:${userId}`;
        const key2 = `friends:${blockedUserId}`;
        this.cacheProvider.sRem(key1, blockedUserId);
        this.cacheProvider.sRem(key2, userId);
        const key = `blocked:${userId}`;
        await this.cacheProvider.sAdd(key, blockedUserId);
    };
    createGroup = async (userId, createGroupDto) => {
        createGroupDto.users?.push(userId);
        const group = await this.groupRepository.create({
            name: createGroupDto.name,
            users: createGroupDto.users,
            admins: [userId],
            roomId: crypto.randomUUID(),
        });
        return group;
    };
    getGroups = async (userId) => {
        const groups = await this.groupRepository.getMany({
            users: { $in: [userId] },
        });
        return groups;
    };
    getFriends = async (userId) => {
        const friends = await this.friendListRepository.getMany({
            $or: [{ userId: userId }, { friendId: userId }],
        }, {
            lean: true,
            populate: [
                { path: "userId", select: "-password" },
                { path: "friendId", select: "-password" },
            ],
        });
        friends.map((f) => {
            if (f.userId._id.toString() === userId) {
                const { userId, ...rest } = f;
                return { ...rest, friend: rest.friendId, friendId: undefined };
            }
            if (f.friendId._id.toString() !== userId) {
                const { friendId, ...rest } = f;
                return { ...rest, friend: rest.userId, userId: undefined };
            }
        });
        return friends;
    };
    getPrivateMessages = async (userId, friendId) => {
        const message = await this.messageRepository.getMany({
            $or: [
                { from: userId, to: friendId },
                { from: friendId, to: userId },
            ],
        }, {
            populate: [
                { path: "from", select: "userName" },
                { path: "to", select: "userName" },
            ],
            lean: true,
        });
        return message;
    };
    getGroupMessages = async (userId, groupId) => {
        return await this.messageRepository.getMany({
            to: groupId,
        }, {
            populate: [{ path: "from" }],
        });
    };
    saveMessage = async (userId, data) => {
        return await this.messageRepository.create({
            from: userId,
            to: data.to,
            text: data.text,
            onModel: data.onModel,
        });
    };
};
UserService = __decorate([
    injectable(),
    __param(0, inject(TOKENS.S3CloudProvider)),
    __param(1, inject(TOKENS.CacheProvider)),
    __param(2, inject(TOKENS.UserRepository)),
    __param(3, inject(TOKENS.GroupRepository)),
    __param(4, inject(TOKENS.FollowRepository)),
    __param(5, inject(TOKENS.FriendRequestRepository)),
    __param(6, inject(TOKENS.FriendListRepository)),
    __param(7, inject(TOKENS.BlockListRepository)),
    __param(8, inject(TOKENS.MessageRepository)),
    __metadata("design:paramtypes", [Function, Object, UserRepository, Function, FollowRepository, Function, Function, Function, Function])
], UserService);
export { UserService };
//# sourceMappingURL=user.service.js.map