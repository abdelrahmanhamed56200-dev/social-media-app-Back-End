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
import { FollowService } from "../service/follow.service.js";
import { inject, injectable } from "tsyringe";
import { TOKENS } from "../../../lib/di/tokens.js";
let FollowController = class FollowController {
    followService;
    constructor(followService) {
        this.followService = followService;
    }
    async followUser(req, res, next) {
        try {
            const result = await this.followService.followUser(req.user.id, req.params.userId);
            return res.status(201).json({
                success: true,
                message: "User followed successfully",
                data: result,
            });
        }
        catch (error) {
            next(error);
        }
    }
    async unfollowUser(req, res, next) {
        try {
            await this.followService.unfollowUser(req.user.id, req.params.userId);
            return res.status(200).json({
                success: true,
                message: "User unfollowed successfully",
            });
        }
        catch (error) {
            next(error);
        }
    }
    async getFollowers(req, res, next) {
        try {
            const page = Number(req.query.page) || 1;
            const limit = Number(req.query.limit) || 20;
            const data = await this.followService.getFollowers(req.params.userId, page, limit);
            return res.status(200).json({
                success: true,
                message: "Followers retrieved successfully",
                data,
            });
        }
        catch (error) {
            next(error);
        }
    }
    async getFollowing(req, res, next) {
        try {
            const page = Number(req.query.page) || 1;
            const limit = Number(req.query.limit) || 20;
            const data = await this.followService.getFollowing(req.params.userId, page, limit);
            return res.status(200).json({
                success: true,
                message: "Following retrieved successfully",
                data,
            });
        }
        catch (error) {
            next(error);
        }
    }
    async getFollowRequests(req, res, next) {
        try {
            const page = Number(req.query.page) || 1;
            const limit = Number(req.query.limit) || 20;
            const data = await this.followService.getFollowRequests(req.user.id, page, limit);
            return res.status(200).json({
                success: true,
                message: "Follow requests retrieved successfully",
                data,
            });
        }
        catch (error) {
            next(error);
        }
    }
    async acceptFollowRequest(req, res, next) {
        try {
            const data = await this.followService.acceptFollowRequest(req.user.id, req.params.requestId);
            return res.status(200).json({
                success: true,
                message: "Follow request accepted successfully",
                data,
            });
        }
        catch (error) {
            next(error);
        }
    }
    async rejectFollowRequest(req, res, next) {
        try {
            const data = await this.followService.rejectFollowRequest(req.user.id, req.params.requestId);
            return res.status(200).json({
                success: true,
                message: "Follow request rejected successfully",
                data,
            });
        }
        catch (error) {
            next(error);
        }
    }
};
FollowController = __decorate([
    injectable(),
    __param(0, inject(TOKENS.FollowService)),
    __metadata("design:paramtypes", [FollowService])
], FollowController);
export { FollowController };
//# sourceMappingURL=follow.controller.js.map