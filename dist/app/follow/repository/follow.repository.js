import { AbstractRepository } from "../../../lib/db/abstract.repository.js";
import { Follow } from "../model/follow.model.js";
export class FollowRepository extends AbstractRepository {
    constructor() {
        super(Follow);
    }
    async findFollow(followerId, followingId) {
        return Follow.findOne({
            follower: followerId,
            following: followingId,
        });
    }
    async getFollowingIds(userId) {
        return Follow.distinct("following", {
            follower: userId,
        });
    }
    async createFollow(followerId, followingId) {
        return Follow.create({
            follower: followerId,
            following: followingId,
        });
    }
    async deleteFollow(followerId, followingId) {
        return Follow.deleteOne({
            follower: followerId,
            following: followingId,
        });
    }
    async getFollowers(userId, page = 1, limit = 20) {
        return Follow.find({ following: userId })
            .populate("follower", "userName")
            .skip((page - 1) * limit)
            .limit(limit)
            .lean();
    }
    async getFollowing(userId, page = 1, limit = 20) {
        return Follow.find({ follower: userId })
            .populate("following", "userName")
            .skip((page - 1) * limit)
            .limit(limit)
            .lean();
    }
}
export default new FollowRepository();
//# sourceMappingURL=follow.repository.js.map