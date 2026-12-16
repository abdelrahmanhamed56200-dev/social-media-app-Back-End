import { Router } from "express";
import commentController from "./controller/comment.controller.js";
import { authGuard } from "../../lib/auth/authGuard.js";
import { validateRequestBody } from "../../lib/validation/validation.js";
import { createCommentDto, updateCommentDto } from "./dto/comment.dto.js";
const commentRouter = Router();
commentRouter.post("/post/:postId", authGuard, validateRequestBody(createCommentDto), commentController.createComment);
commentRouter.get("/post/:postId", authGuard, commentController.getPostComments);
commentRouter.get("/:id", authGuard, commentController.getCommentById);
commentRouter.patch("/:id", authGuard, validateRequestBody(updateCommentDto), commentController.updateComment);
commentRouter.delete("/:id", authGuard, commentController.deleteComment);
export default commentRouter;
//# sourceMappingURL=route.js.map