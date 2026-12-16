import userRepository from "../repository/user.repository.js";
import { userNotExist } from "../errors.js";
import followRepository from "../../follow/repository/follow.repository.js";
import { AppError } from "../../../lib/error/error.js";
import { s3CloudProvider } from "../../../lib/cloud/init.js";
import fs from "node:fs";
class UserService {
    cloudProvider = s3CloudProvider;
    userRepository = userRepository;
    async getProfile(userId) {
        const user = await userRepository.findProfileById(userId);
        if (!user) {
            throw userNotExist;
        }
        return user;
    }
    async updateProfile(userId, data) {
        const updatedUser = await userRepository.updateProfile(userId, data);
        if (!updatedUser) {
            throw userNotExist;
        }
        return updatedUser;
    }
    async updatePrivacy(userId, isPrivate) {
        const user = await userRepository.updatePrivacy(userId, isPrivate);
        if (!user) {
            throw userNotExist;
        }
        return {
            isPrivate: user.isPrivate,
        };
    }
    async searchUsers(search, currentUserId, page = 1, limit = 20) {
        const normalizedSearch = search.trim();
        if (normalizedSearch.length < 2) {
            throw new AppError("Search query must be at least 2 characters", 400);
        }
        const safePage = Math.max(1, page);
        const safeLimit = Math.min(50, Math.max(1, limit));
        return userRepository.searchUsers(normalizedSearch, currentUserId, safePage, safeLimit);
    }
    async getSuggestions(currentUserId, limit = 10) {
        const safeLimit = Math.min(50, Math.max(1, limit));
        const followingIds = await followRepository.getFollowingIds(currentUserId);
        const excludedIds = [currentUserId, ...followingIds.map((id) => id.toString())];
        return userRepository.getSuggestions(excludedIds, safeLimit);
    }
    uploadProfilePicture = async (file, userId) => {
        file.buffer = fs.readFileSync(file.path);
        const key = await this.cloudProvider.uploadFile(file, `users/${userId}/profilePicture`);
        await this.userRepository.update({ _id: userId }, { profilePicturePath: key });
    };
    generatePresignedUrl = async (file, userId) => {
        return await this.cloudProvider.generatePresignedUrl(file, `users/${userId}`);
    };
    deleteProfilePicture = async (userId) => {
        const user = await this.userRepository.findById(userId);
        if (!user?.profilePicturePath) {
            throw new AppError("User does not have a profile picture", 404);
        }
        await this.cloudProvider.deleteFile(user.profilePicturePath);
        await this.userRepository.update({ _id: userId }, { $unset: { profilePicturePath: "" } });
    };
}
export default new UserService();
//# sourceMappingURL=user.service.js.map