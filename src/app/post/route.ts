import { Router } from "express";
import { authGuard } from "../../lib/auth/authGuard.js";
import { validateRequestBody } from "../../lib/validation/validation.js";
import { createPostDto, updatePostDto } from "./dto/post.dto.js";
import { container } from "tsyringe";
import { TOKENS } from "../../lib/di/tokens.js";
import type { PostController } from "./controller/post.controller.js";

const postController = container.resolve<PostController>(TOKENS.PostController);

const postRouter = Router();

postRouter.post("/", authGuard, validateRequestBody(createPostDto), postController.createPost);

postRouter.get("/", authGuard, postController.getAllPosts);

postRouter.get("/:id", authGuard, postController.getPostById);

postRouter.patch("/:id", authGuard, validateRequestBody(updatePostDto), postController.updatePost);

postRouter.delete("/:id", authGuard, postController.deletePost);

export default postRouter;
