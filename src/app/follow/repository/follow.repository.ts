import { AbstractRepository } from "../../../lib/db/abstract.repository.js";
import { Follow } from "../model/follow.model.js";
import type { IFollow } from "../interface/follow.interface.js";
import { injectable } from "tsyringe";

@injectable()
export class FollowRepository extends AbstractRepository<IFollow> {
  constructor() {
    super(Follow);
  }

  async findFollow(followerId: string, followingId: string) {
    return Follow.findOne({
      follower: followerId,
      following: followingId,
    });
  }

  async getFollowingIds(userId: string) {
    return Follow.distinct("following", {
      follower: userId,
    });
  }

  async createFollow(followerId: string, followingId: string) {
    return Follow.create({
      follower: followerId,
      following: followingId,
    });
  }

  async deleteFollow(followerId: string, followingId: string) {
    return Follow.deleteOne({
      follower: followerId,
      following: followingId,
    });
  }

  async getFollowers(userId: string, page = 1, limit = 20) {
    return Follow.find({ following: userId })
      .populate("follower", "userName")
      .skip((page - 1) * limit)
      .limit(limit)
      .lean();
  }

  async getFollowing(userId: string, page = 1, limit = 20) {
    return Follow.find({ follower: userId })
      .populate("following", "userName")
      .skip((page - 1) * limit)
      .limit(limit)
      .lean();
  }
}
