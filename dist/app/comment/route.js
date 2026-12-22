import { Router } from "express";
import { CommentController } from "./controller/comment.controller.js";
import { authGuard } from "../../lib/auth/authGuard.js";
import { validateRequestBody } from "../../lib/validation/validation.js";
import { createCommentDto, updateCommentDto } from "./dto/comment.dto.js";
import { container } from "tsyringe";
import { TOKENS } from "../../lib/di/tokens.js";
const commentController = container.resolve(TOKENS.CommentController);
const commentRouter = Router();
commentRouter.post("/post/:postId", authGuard, validateRequestBody(createCommentDto), commentController.createComment);
commentRouter.get("/post/:postId", authGuard, commentController.getPostComments);
commentRouter.get("/:id", authGuard, commentController.getCommentById);
commentRouter.patch("/:id", authGuard, validateRequestBody(updateCommentDto), commentController.updateComment);
commentRouter.delete("/:id", authGuard, commentController.deleteComment);
export default commentRouter;
//# sourceMappingURL=route.js.map