import { AbstractRepository } from "../../../lib/db/abstract.repository.js";
import type { IFollow } from "../interface/follow.interface.js";
export declare class FollowRepository extends AbstractRepository<IFollow> {
    constructor();
    findFollow(followerId: string, followingId: string): Promise<(import("mongoose").Document<unknown, {}, IFollow, {}, import("mongoose").DefaultSchemaOptions> & IFollow & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    } & {
        id: string;
    }) | null>;
    getFollowingIds(userId: string): Promise<import("mongoose").Types.ObjectId[]>;
    createFollow(followerId: string, followingId: string): Promise<import("mongoose").Document<unknown, {}, IFollow, {}, import("mongoose").DefaultSchemaOptions> & IFollow & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    } & {
        id: string;
    }>;
    deleteFollow(followerId: string, followingId: string): Promise<import("mongodb").DeleteResult>;
    getFollowers(userId: string, page?: number, limit?: number): Promise<(IFollow & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    })[]>;
    getFollowing(userId: string, page?: number, limit?: number): Promise<(IFollow & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    })[]>;
}
declare const _default: FollowRepository;
export default _default;
//# sourceMappingURL=follow.repository.d.ts.map