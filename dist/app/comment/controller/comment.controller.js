import commentService from "../service/comment.service.js";
class CommentController {
    async createComment(req, res, next) {
        try {
            const comment = await commentService.createComment(req.body.content, req.params.postId, req.user.id);
            return res.status(201).json({
                success: true,
                message: "Comment created successfully",
                data: comment,
            });
        }
        catch (error) {
            next(error);
        }
    }
    async getPostComments(req, res, next) {
        try {
            const comments = await commentService.getPostComments(req.params.postId);
            return res.status(200).json({
                success: true,
                message: "Comments retrieved successfully",
                results: comments.length,
                data: comments,
            });
        }
        catch (error) {
            next(error);
        }
    }
    async getCommentById(req, res, next) {
        try {
            const comment = await commentService.getCommentById(req.params.id);
            return res.status(200).json({
                success: true,
                message: "Comment retrieved successfully",
                data: comment,
            });
        }
        catch (error) {
            next(error);
        }
    }
    async updateComment(req, res, next) {
        try {
            const comment = await commentService.updateComment(req.params.id, req.user.id, req.body.content);
            return res.status(200).json({
                success: true,
                message: "Comment updated successfully",
                data: comment,
            });
        }
        catch (error) {
            next(error);
        }
    }
    async deleteComment(req, res, next) {
        try {
            const result = await commentService.deleteComment(req.params.id, req.user.id);
            return res.status(200).json({
                success: true,
                ...result,
            });
        }
        catch (error) {
            next(error);
        }
    }
}
export default new CommentController();
//# sourceMappingURL=comment.controller.js.map