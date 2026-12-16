import { User } from "../model/user.model.js";
import { AbstractRepository } from "../../../lib/db/abstract.repository.js";
import type { IUser } from "../interface/user.interface.js";
import { injectable } from "tsyringe";

@injectable()
export class UserRepository extends AbstractRepository<IUser> {
  constructor() {
    super(User);
  }

  async findByEmail(email: string) {
    return this.getOne({
      email: email.trim().toLowerCase(),
    });
  }

  async findProfileById(userId: string) {
    return User.findOne({
      _id: userId,
      isDeleted: false,
    }).select("-password");
  }

  async findUserForLogin(email: string) {
    return User.findOne({
      email: email.trim().toLowerCase(),
    }).select("+password");
  }

  async updateProfile(userId: string, data: Partial<Pick<IUser, "userName" | "phoneNumber" | "gender">>) {
    return this.update(
      {
        _id: userId,
        isDeleted: false,
      },
      {
        $set: data,
      },
    );
  }

  async incrementFailedLoginAttempts(userId: string) {
    return User.findByIdAndUpdate(
      userId,
      { $inc: { failedLoginAttempts: 1 } },
      {
        new: true,
        runValidators: true,
      },
    );
  }

  async resetFailedLoginAttempts(userId: string) {
    return User.findByIdAndUpdate(
      userId,
      { $set: { failedLoginAttempts: 0 } },
      {
        new: true,
        runValidators: true,
      },
    );
  }

  async updatePrivacy(userId: string, isPrivate: boolean) {
    return this.update(
      {
        _id: userId,
        isDeleted: false,
      },
      {
        $set: { isPrivate },
      },
    );
  }

  async searchUsers(search: string, currentUserId: string, page = 1, limit = 20) {
    const escapedSearch = search.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

    return User.find({
      _id: { $ne: currentUserId },
      isDeleted: false,
      userName: { $regex: escapedSearch, $options: "i" },
    })
      .select("userName gender isPrivate createdAt")
      .skip((page - 1) * limit)
      .limit(limit)
      .lean();
  }

  async getSuggestions(excludedIds: string[], limit = 10) {
    return User.find({
      _id: { $nin: excludedIds },
      isDeleted: false,
    })
      .select("userName gender isPrivate createdAt")
      .limit(limit)
      .lean();
  }
}
