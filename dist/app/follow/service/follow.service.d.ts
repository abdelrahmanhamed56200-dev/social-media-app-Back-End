import mongoose from "mongoose";
import { FollowRepository } from "../repository/follow.repository.js";
import { UserRepository } from "../../user/repository/user.repository.js";
import { FollowRequestRepository } from "../repository/follow-request.repository.js";
export declare class FollowService {
    private readonly followRepository;
    private readonly followRequestRepository;
    private readonly userRepository;
    constructor(followRepository: FollowRepository, followRequestRepository: FollowRequestRepository, userRepository: UserRepository);
    followUser(followerId: string, followingId: string): Promise<(mongoose.Document<unknown, {}, import("../interface/follow.interface.js").IFollow, {}, mongoose.DefaultSchemaOptions> & import("../interface/follow.interface.js").IFollow & {
        _id: mongoose.Types.ObjectId;
    } & {
        __v: number;
    } & {
        id: string;
    }) | (mongoose.Document<unknown, {}, import("../interface/follow-request.interface.js").IFollowRequest, {}, mongoose.DefaultSchemaOptions> & import("../interface/follow-request.interface.js").IFollowRequest & {
        _id: mongoose.Types.ObjectId;
    } & {
        __v: number;
    } & {
        id: string;
    }) | null>;
    unfollowUser(followerId: string, followingId: string): Promise<mongoose.mongo.DeleteResult>;
    getFollowers(userId: string, page?: number, limit?: number): Promise<(import("../interface/follow.interface.js").IFollow & {
        _id: mongoose.Types.ObjectId;
    } & {
        __v: number;
    })[]>;
    getFollowing(userId: string, page?: number, limit?: number): Promise<(import("../interface/follow.interface.js").IFollow & {
        _id: mongoose.Types.ObjectId;
    } & {
        __v: number;
    })[]>;
    getFollowRequests(userId: string, page?: number, limit?: number): Promise<(import("../interface/follow-request.interface.js").IFollowRequest & {
        _id: mongoose.Types.ObjectId;
    } & {
        __v: number;
    })[]>;
    acceptFollowRequest(userId: string, requestId: string): Promise<mongoose.Document<unknown, {}, import("../interface/follow-request.interface.js").IFollowRequest, {}, mongoose.DefaultSchemaOptions> & import("../interface/follow-request.interface.js").IFollowRequest & {
        _id: mongoose.Types.ObjectId;
    } & {
        __v: number;
    } & {
        id: string;
    }>;
    rejectFollowRequest(userId: string, requestId: string): Promise<mongoose.Document<unknown, {}, import("../interface/follow-request.interface.js").IFollowRequest, {}, mongoose.DefaultSchemaOptions> & import("../interface/follow-request.interface.js").IFollowRequest & {
        _id: mongoose.Types.ObjectId;
    } & {
        __v: number;
    } & {
        id: string;
    }>;
}
//# sourceMappingURL=follow.service.d.ts.map