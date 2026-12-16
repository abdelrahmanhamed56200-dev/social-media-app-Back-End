import mongoose from "mongoose";
declare class FollowService {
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
declare const _default: FollowService;
export default _default;
//# sourceMappingURL=follow.service.d.ts.map