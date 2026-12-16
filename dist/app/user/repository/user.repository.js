import { User } from "../model/user.model.js";
import { AbstractRepository } from "../../../lib/db/abstract.repository.js";
export class UserRepository extends AbstractRepository {
    constructor() {
        super(User);
    }
    async findByEmail(email) {
        return this.getOne({
            email: email.trim().toLowerCase(),
        });
    }
    async findProfileById(userId) {
        return User.findOne({
            _id: userId,
            isDeleted: false,
        }).select("-password");
    }
    async findUserForLogin(email) {
        return User.findOne({
            email: email.trim().toLowerCase(),
        }).select("+password");
    }
    async updateProfile(userId, data) {
        return this.update({
            _id: userId,
            isDeleted: false,
        }, {
            $set: data,
        });
    }
    async incrementFailedLoginAttempts(userId) {
        return User.findByIdAndUpdate(userId, { $inc: { failedLoginAttempts: 1 } }, {
            new: true,
            runValidators: true,
        });
    }
    async resetFailedLoginAttempts(userId) {
        return User.findByIdAndUpdate(userId, { $set: { failedLoginAttempts: 0 } }, {
            new: true,
            runValidators: true,
        });
    }
    async updatePrivacy(userId, isPrivate) {
        return this.update({
            _id: userId,
            isDeleted: false,
        }, {
            $set: { isPrivate },
        });
    }
    async searchUsers(search, currentUserId, page = 1, limit = 20) {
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
    async getSuggestions(excludedIds, limit = 10) {
        return User.find({
            _id: { $nin: excludedIds },
            isDeleted: false,
        })
            .select("userName gender isPrivate createdAt")
            .limit(limit)
            .lean();
    }
}
export default new UserRepository();
//# sourceMappingURL=user.repository.js.map