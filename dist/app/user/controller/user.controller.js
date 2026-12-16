import userService from "../service/user.service.js";
class UserController {
    userService = userService;
    async getProfile(req, res, next) {
        try {
            const user = await userService.getProfile(req.user.id);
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
            const user = await userService.updateProfile(req.user.id, req.body);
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
            const data = await userService.updatePrivacy(req.user.id, req.body.isPrivate);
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
            const users = await userService.searchUsers(search, req.user.id, page, limit);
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
            const users = await userService.getSuggestions(req.user.id, limit);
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
}
export default new UserController();
//# sourceMappingURL=user.controller.js.map