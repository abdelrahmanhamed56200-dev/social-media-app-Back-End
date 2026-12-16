import { TOKENS } from "../../../lib/di/tokens.js";
import type { PostService } from "../service/post.service.js";
import container from "../../../lib/di/container.js";
import type { createPostDto } from "../dto/post.dto.js";
import jwt, { type JwtPayload } from "jsonwebtoken";
import { graphQLAuthGuard } from "../../../lib/auth/authGuard.js";
const postService = container.resolve<PostService>(TOKENS.PostService);

export async function addPostResolver(_parent: any, args: createPostDto, context: any) {
  try {
    const payload = graphQLAuthGuard(context);
    const post = await postService.createPost(args, payload.sub as string);
    return { message: "Post created successfully", success: true, data: post };
  } catch (error) {
    throw error;
  }
}
