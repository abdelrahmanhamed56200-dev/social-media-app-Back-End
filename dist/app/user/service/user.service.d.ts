import { UserRepository } from "../repository/user.repository.js";
import type { Gender } from "../../../lib/enum/enum.js";
import { FollowRepository } from "../../follow/repository/follow.repository.js";
import type { FriendRequestRepository } from "../repository/friend-request-repository.js";
import type { FriendListRepository } from "../repository/friend-list-repository.js";
import type { BlockListRepository } from "../repository/block-list-repository.js";
import type { ICacheProvider } from "../../../pkg/cache/cache.interface.js";
import type { CreateGroupDTO } from "../dto/user-group-dto.js";
import type { GroupRepository } from "../repository/group.repository.js";
import type { MessageRepository } from "../repository/message.repository.js";
import type { OnModel } from "../interface/message.interface.js";
import type { S3CloudProvider } from "../../../pkg/cloud/s3.cloud.js";
export declare class UserService {
    private readonly s3CloudProvider;
    private readonly cacheProvider;
    private readonly userRepository;
    private readonly groupRepository;
    private readonly followRepository;
    private readonly friendRequestRepository;
    private readonly friendListRepository;
    private readonly blockListRepository;
    private readonly messageRepository;
    constructor(s3CloudProvider: S3CloudProvider, cacheProvider: ICacheProvider, userRepository: UserRepository, groupRepository: GroupRepository, followRepository: FollowRepository, friendRequestRepository: FriendRequestRepository, friendListRepository: FriendListRepository, blockListRepository: BlockListRepository, messageRepository: MessageRepository);
    getProfile: (userId: string) => Promise<import("mongoose").Document<unknown, {}, import("../interface/user.interface.js").IUser, {}, import("mongoose").DefaultSchemaOptions> & import("../interface/user.interface.js").IUser & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    } & {
        id: string;
    }>;
    updateProfile: (userId: string, data: {
        userName?: string;
        phoneNumber?: string;
        gender?: Gender;
    }) => Promise<any>;
    updatePrivacy: (userId: string, isPrivate: boolean) => Promise<{
        isPrivate: any;
    }>;
    searchUsers: (search: string, currentUserId: string, page?: number, limit?: number) => Promise<(import("../interface/user.interface.js").IUser & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    })[]>;
    getSuggestions: (currentUserId: string, limit?: number) => Promise<(import("../interface/user.interface.js").IUser & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    })[]>;
    uploadProfilePicture: (file: Express.Multer.File, userId: string) => Promise<void>;
    generatePresignedUrl: (file: Partial<Express.Multer.File>, userId: string) => Promise<string>;
    deleteProfilePicture: (userId: string) => Promise<void>;
    createFriendRequest: (userId: string, receiverId: string) => Promise<void>;
    acceptRequest: (userId: string, requestId: string) => Promise<void>;
    rejectRequest: (userId: string, requestId: string) => Promise<void>;
    blockUser: (userId: string, blockedUserId: string) => Promise<void>;
    createGroup: (userId: string, createGroupDto: CreateGroupDTO) => Promise<any>;
    getGroups: (userId: string) => Promise<any>;
    getFriends: (userId: string) => Promise<any>;
    getPrivateMessages: (userId: string, friendId: string) => Promise<any>;
    getGroupMessages: (userId: string, groupId: string) => Promise<any>;
    saveMessage: (userId: string, data: {
        text: string;
        to: string;
        onModel: OnModel;
    }) => Promise<any>;
}
//# sourceMappingURL=user.service.d.ts.map