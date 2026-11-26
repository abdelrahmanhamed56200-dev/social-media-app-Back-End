import userRepository from "../repository/user.repository.js";
import { userNotExist } from "../errors.js";
import type { Gender } from "../../../lib/enum/enum.js";
import followRepository from "../../follow/repository/follow.repository.js";
import { AppError } from "../../../lib/error/error.js";
class UserService {
  async getProfile(userId: string) {
    const user = await userRepository.findProfileById(userId);

    if (!user) {
      throw userNotExist;
    }

    return user;
  }

  async updateProfile(
    userId: string,
    data: {
      userName?: string;
      phoneNumber?: string;
      gender?: Gender;
    },
  ) {
    const updatedUser = await userRepository.updateProfile(userId, data);

    if (!updatedUser) {
      throw userNotExist;
    }

    return updatedUser;
  }

  async updatePrivacy(userId: string, isPrivate: boolean) {
    const user = await userRepository.updatePrivacy(userId, isPrivate);

    if (!user) {
      throw userNotExist;
    }

    return {
      isPrivate: user.isPrivate,
    };
  }

  async searchUsers(search: string, currentUserId: string, page = 1, limit = 20) {
    const normalizedSearch = search.trim();

    if (normalizedSearch.length < 2) {
      throw new AppError("Search query must be at least 2 characters", 400);
    }

    const safePage = Math.max(1, page);
    const safeLimit = Math.min(50, Math.max(1, limit));

    return userRepository.searchUsers(normalizedSearch, currentUserId, safePage, safeLimit);
  }

  async getSuggestions(currentUserId: string, limit = 10) {
    const safeLimit = Math.min(50, Math.max(1, limit));

    const followingIds = await followRepository.getFollowingIds(currentUserId);

    const excludedIds = [currentUserId, ...followingIds.map((id) => id.toString())];

    return userRepository.getSuggestions(excludedIds, safeLimit);
  }
}

export default new UserService();
