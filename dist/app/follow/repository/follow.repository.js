var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
import { AbstractRepository } from "../../../lib/db/abstract.repository.js";
import { Follow } from "../model/follow.model.js";
import { injectable } from "tsyringe";
let FollowRepository = class FollowRepository extends AbstractRepository {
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
};
FollowRepository = __decorate([
    injectable(),
    __metadata("design:paramtypes", [])
], FollowRepository);
export { FollowRepository };
//# sourceMappingURL=follow.repository.js.map