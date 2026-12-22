import { UserRepository } from "../repository/user.repository.js";
import { userNotExist } from "../errors.js";
import type { Gender } from "../../../lib/enum/enum.js";
import { FollowRepository } from "../../follow/repository/follow.repository.js";
import { AppError } from "../../../lib/error/error.js";
// import type { ICloudProvider } from "../../../pkg/cloud/cloud.interface.js";
// import { s3CloudProvider } from "../../../lib/cloud/init.js";
import fs from "node:fs";
import { inject, injectable } from "tsyringe";
import { TOKENS } from "../../../lib/di/tokens.js";
import type { FriendRequestRepository } from "../repository/friend-request-repository.js";
import type { FriendListRepository } from "../repository/friend-list-repository.js";
import type { BlockListRepository } from "../repository/block-list-repository.js";
import type { ICacheProvider } from "../../../pkg/cache/cache.interface.js";
import type { CreateGroupDTO } from "../dto/user-group-dto.js";
import type { GroupRepository } from "../repository/group.repository.js";
import crypto from "crypto";
import type { MessageRepository } from "../repository/message.repository.js";
import type { OnModel } from "../interface/message.interface.js";
import type { S3CloudProvider } from "../../../pkg/cloud/s3.cloud.js";
@injectable()
export class UserService {
  constructor(
    @inject(TOKENS.S3CloudProvider) private readonly s3CloudProvider: S3CloudProvider,
    @inject(TOKENS.CacheProvider) private readonly cacheProvider: ICacheProvider,
    @inject(TOKENS.UserRepository) private readonly userRepository: UserRepository,
    @inject(TOKENS.GroupRepository) private readonly groupRepository: GroupRepository,
    @inject(TOKENS.FollowRepository) private readonly followRepository: FollowRepository,
    @inject(TOKENS.FriendRequestRepository) private readonly friendRequestRepository: FriendRequestRepository,
    @inject(TOKENS.FriendListRepository) private readonly friendListRepository: FriendListRepository,
    @inject(TOKENS.BlockListRepository) private readonly blockListRepository: BlockListRepository,
    @inject(TOKENS.MessageRepository) private readonly messageRepository: MessageRepository,
  ) {}
  getProfile = async (userId: string) => {
    const user = await this.userRepository.findProfileById(userId);

    if (!user) {
      throw userNotExist;
    }

    return user;
  };

  updateProfile = async (
    userId: string,
    data: {
      userName?: string;
      phoneNumber?: string;
      gender?: Gender;
    },
  ) => {
    const updatedUser = await this.userRepository.updateProfile(userId, data);

    if (!updatedUser) {
      throw userNotExist;
    }

    return updatedUser;
  };

  updatePrivacy = async (userId: string, isPrivate: boolean) => {
    const user = await this.userRepository.updatePrivacy(userId, isPrivate);

    if (!user) {
      throw userNotExist;
    }

    return {
      isPrivate: user.isPrivate,
    };
  };

  searchUsers = async (search: string, currentUserId: string, page = 1, limit = 20) => {
    const normalizedSearch = search.trim();

    if (normalizedSearch.length < 2) {
      throw new AppError("Search query must be at least 2 characters", 400);
    }

    const safePage = Math.max(1, page);
    const safeLimit = Math.min(50, Math.max(1, limit));

    return this.userRepository.searchUsers(normalizedSearch, currentUserId, safePage, safeLimit);
  };

  getSuggestions = async (currentUserId: string, limit = 10) => {
    const safeLimit = Math.min(50, Math.max(1, limit));

    const followingIds = await this.followRepository.getFollowingIds(currentUserId);

    const excludedIds = [currentUserId, ...followingIds.map((id) => id.toString())];

    return this.userRepository.getSuggestions(excludedIds, safeLimit);
  };

  uploadProfilePicture = async (file: Express.Multer.File, userId: string) => {
    file.buffer = fs.readFileSync(file.path);
    const key = await this.s3CloudProvider.uploadFile(file, `users/${userId}/profilePicture`);
    await this.userRepository.update({ _id: userId }, { profilePicturePath: key });
  };

  generatePresignedUrl = async (file: Partial<Express.Multer.File>, userId: string) => {
    return await this.s3CloudProvider.generatePresignedUrl(file, `users/${userId}`);
  };

  deleteProfilePicture = async (userId: string) => {
    const user = await this.userRepository.findById(userId);
    if (!user?.profilePicturePath) {
      throw new AppError("User does not have a profile picture", 404);
    }
    await this.s3CloudProvider.deleteFile(user.profilePicturePath);
    await this.userRepository.update({ _id: userId }, { $unset: { profilePicturePath: "" } });
  };

  createFriendRequest = async (userId: string, receiverId: string) => {
    if (userId === receiverId) throw new AppError("You cannot send a friend request to yourself", 400);
    const key = `friends:${userId}`;
    const isFriend = await this.cacheProvider.sIsMember(key, receiverId);
    if (isFriend) throw new AppError("You are already friends", 400);

    const isBlocked = await this.blockListRepository.getOne({
      $or: [
        { userId: userId, blockedUserId: receiverId },
        { userId: receiverId, blockedUserId: userId },
      ],
    });
    if (isBlocked) throw new AppError("You have blocked this user", 403);

    const requestExist = await this.friendRequestRepository.getOne({
      $or: [
        { senderId: userId, receiverId: receiverId },
        { senderId: receiverId, receiverId: userId },
      ],
    });
    if (requestExist) throw new AppError("Friend request already sent", 400);

    await this.friendRequestRepository.create({
      senderId: userId,
      receiverId: receiverId,
    });
  };

  acceptRequest = async (userId: string, requestId: string) => {
    const friendRequest = await this.friendRequestRepository.getOne({ _id: requestId });
    if (!friendRequest) throw new AppError("Friend request not found", 404);
    if (friendRequest.receiverId.toString() !== userId)
      throw new AppError("You are not authorized to accept this request", 403);
    await this.friendRequestRepository.delete({ _id: requestId });
    await this.friendListRepository.create({ userId: userId, friendId: friendRequest.senderId });
    const key1 = `friends:${userId}`;
    const key2 = `friends:${friendRequest.senderId.toString()}`;
    await this.cacheProvider.sAdd(key1, friendRequest.senderId.toString());
    await this.cacheProvider.sAdd(key2, userId);
  };
  rejectRequest = async (userId: string, requestId: string) => {
    const friendRequest = await this.friendRequestRepository.getOne({ _id: requestId });
    if (!friendRequest) throw new AppError("Friend request not found", 404);
    if (friendRequest.receiverId.toString() !== userId)
      throw new AppError("You are not authorized to reject this request", 403);
    await this.friendRequestRepository.delete({ _id: requestId });
  };

  blockUser = async (userId: string, blockedUserId: string) => {
    if (userId === blockedUserId) throw new AppError("You cannot block yourself", 403);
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

  createGroup = async (userId: string, createGroupDto: CreateGroupDTO) => {
    createGroupDto.users?.push(userId);
    const group = await this.groupRepository.create({
      name: createGroupDto.name,
      users: createGroupDto.users!,
      admins: [userId],
      roomId: crypto.randomUUID(),
    });
    return group;
  };

  getGroups = async (userId: string) => {
    const groups = await this.groupRepository.getMany({
      users: { $in: [userId] },
    });
    return groups;
  };

  getFriends = async (userId: string) => {
    const friends = await this.friendListRepository.getMany(
      {
        $or: [{ userId: userId }, { friendId: userId }],
      },
      {
        lean: true,
        populate: [
          { path: "userId", select: "-password" },
          { path: "friendId", select: "-password" },
        ],
      },
    );
    friends.map((f: any) => {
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

  getPrivateMessages = async (userId: string, friendId: string) => {
    const message = await this.messageRepository.getMany(
      {
        $or: [
          { from: userId, to: friendId },
          { from: friendId, to: userId },
        ],
      },
      {
        populate: [
          { path: "from", select: "userName" },
          { path: "to", select: "userName" },
        ],
        lean: true,
      },
    );
    return message;
  };

  getGroupMessages = async (userId: string, groupId: string) => {
    return await this.messageRepository.getMany(
      {
        to: groupId,
      },
      {
        populate: [{ path: "from" }],
      },
    );
  };

  saveMessage = async (userId: string, data: { text: string; to: string; onModel: OnModel }) => {
    return await this.messageRepository.create({
      from: userId,
      to: data.to,
      text: data.text,
      onModel: data.onModel,
    });
  };
}
