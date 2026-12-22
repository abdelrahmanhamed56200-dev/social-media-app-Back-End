var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
import { UserService } from "../service/user.service.js";
import { inject, injectable } from "tsyringe";
import { TOKENS } from "../../../lib/di/tokens.js";
let UserController = class UserController {
    userService;
    constructor(userService) {
        this.userService = userService;
    }
    async getProfile(req, res, next) {
        try {
            const user = await this.userService.getProfile(req.user.id);
            return res.status(200).json({
                success: true,
                message: "Profile retrieved successfully",
                data: user,
            });
        }
        catch (error) {
            next(error);
        }
    }
    async updateProfile(req, res, next) {
        try {
            const user = await this.userService.updateProfile(req.user.id, req.body);
            return res.status(200).json({
                success: true,
                message: "Profile updated successfully",
                data: user,
            });
        }
        catch (error) {
            next(error);
        }
    }
    async updatePrivacy(req, res, next) {
        try {
            const data = await this.userService.updatePrivacy(req.user.id, req.body.isPrivate);
            return res.status(200).json({
                success: true,
                message: "Privacy settings updated successfully",
                data,
            });
        }
        catch (error) {
            next(error);
        }
    }
    async searchUsers(req, res, next) {
        try {
            const search = String(req.query.search ?? "");
            const page = Number(req.query.page) || 1;
            const limit = Number(req.query.limit) || 20;
            const users = await this.userService.searchUsers(search, req.user.id, page, limit);
            return res.status(200).json({
                success: true,
                message: "Users retrieved successfully",
                results: users.length,
                data: users,
            });
        }
        catch (error) {
            next(error);
        }
    }
    async getSuggestions(req, res, next) {
        try {
            const limit = Number(req.query.limit) || 10;
            const users = await this.userService.getSuggestions(req.user.id, limit);
            return res.status(200).json({
                success: true,
                message: "User suggestions retrieved successfully",
                results: users.length,
                data: users,
            });
        }
        catch (error) {
            next(error);
        }
    }
    uploadProfilePicture = async (req, res, next) => {
        try {
            await this.userService.uploadProfilePicture(req.file, req.user?.id);
            res.json({
                success: true,
                message: "Profile picture uploaded successfully",
            });
        }
        catch (error) {
            next(error);
        }
    };
    generatePresignedUrl = async (req, res, next) => {
        try {
            const { fileName, contentType } = req.body;
            const url = await this.userService.generatePresignedUrl({ mimetype: contentType, originalname: fileName }, req.user?.id);
            res.json({
                success: true,
                message: "OK",
                data: { url },
            });
        }
        catch (error) {
            next(error);
        }
    };
    deleteProfilePicture = async (req, res, next) => {
        try {
            await this.userService.deleteProfilePicture(req.user?.id);
            res.json({
                success: true,
                message: "Profile picture deleted successfully",
            });
        }
        catch (error) {
            next(error);
        }
    };
    createFriendRequest = async (req, res, next) => {
        try {
            const { receiverId } = req.body;
            const userId = req.user?.sub;
            await this.userService.createFriendRequest(userId, receiverId);
            res.json({
                success: true,
                message: "Friend request sent successfully",
            });
        }
        catch (error) {
            next(error);
        }
    };
    acceptRequest = async (req, res, next) => {
        try {
            const { requestId } = req.params;
            const userId = req.user?.sub;
            await this.userService.acceptRequest(userId, requestId);
            res.json({
                success: true,
                message: "Friend request accepted",
            });
        }
        catch (error) {
            next(error);
        }
    };
    rejectRequest = async (req, res, next) => {
        try {
            const { requestId } = req.params;
            const userId = req.user?.sub;
            await this.userService.rejectRequest(userId, requestId);
            res.json({
                success: true,
                message: "Friend request rejected",
            });
        }
        catch (error) {
            next(error);
        }
    };
    blockUser = async (req, res, next) => {
        try {
            const { blockedUserId } = req.body;
            const userId = req.user?.sub;
            await this.userService.blockUser(userId, blockedUserId);
            res.json({
                success: true,
                message: "Friend blocked",
            });
        }
        catch (error) {
            next(error);
        }
    };
    createGroup = async (req, res, next) => {
        try {
            const userId = req.user?.sub;
            const group = await this.userService.createGroup(userId, req.body);
            res.json({
                success: true,
                message: "Group created successfully",
                data: { group },
            });
        }
        catch (error) {
            next(error);
        }
    };
    getGroups = async (req, res, next) => {
        try {
            const userId = req.user?.sub;
            const groups = await this.userService.getGroups(userId);
            res.json({
                success: true,
                message: "Groups fetched successfully",
                data: { groups },
            });
        }
        catch (error) {
            next(error);
        }
    };
    getFriends = async (req, res, next) => {
        try {
            const userId = req.user?.sub;
            const friends = await this.userService.getFriends(userId);
            res.json({
                success: true,
                message: "Groups fetched successfully",
                data: { friends: friends },
            });
        }
        catch (error) {
            next(error);
        }
    };
    getPrivateMessages = async (req, res, next) => {
        try {
            const userId = req.user?.sub;
            const friendId = req.params.friendId;
            const privateMessages = await this.userService.getPrivateMessages(userId, friendId);
            res.json({
                success: true,
                message: "Private messages fetched successfully",
                data: { privateMessages: privateMessages },
            });
        }
        catch (error) {
            next(error);
        }
    };
    getGroupMessages = async (req, res, next) => {
        try {
            const userId = req.user?.sub;
            const groupId = req.params.groupId;
            const groupMessages = await this.userService.getPrivateMessages(userId, groupId);
            res.json({
                success: true,
                message: "Group messages fetched successfully",
                data: { groupMessages: groupMessages },
            });
        }
        catch (error) {
            next(error);
        }
    };
};
UserController = __decorate([
    injectable(),
    __param(0, inject(TOKENS.UserService)),
    __metadata("design:paramtypes", [UserService])
], UserController);
export { UserController };
//# sourceMappingURL=user.controller.js.map