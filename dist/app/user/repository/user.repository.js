var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
import { User } from "../model/user.model.js";
import { AbstractRepository } from "../../../lib/db/abstract.repository.js";
import { injectable } from "tsyringe";
let UserRepository = class UserRepository extends AbstractRepository {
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
};
UserRepository = __decorate([
    injectable(),
    __metadata("design:paramtypes", [])
], UserRepository);
export { UserRepository };
//# sourceMappingURL=user.repository.js.map