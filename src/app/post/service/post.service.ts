import { Types } from "mongoose";
import { AppError } from "../../../lib/error/error.js";
import { PostRepository } from "../repository/post.repository.js";
import { CommentRepository } from "../../comment/repository/comment.repository.js";
import { inject, injectable } from "tsyringe";
import { TOKENS } from "../../../lib/di/tokens.js";
import type { UserRepository } from "../../user/repository/user.repository.js";
import type { IPost } from "../interface/post.interface.js";
import type { IUser } from "../../user/interface/user.interface.js";
import type { createPostDto } from "../dto/post.dto.js";

@injectable()
export class PostService {
  constructor(
    @inject(TOKENS.PostRepository) private readonly postRepository: PostRepository,
    @inject(TOKENS.CommentRepository) private readonly commentRepository: CommentRepository,
    @inject(TOKENS.UserRepository) private readonly userRepository: UserRepository,
  ) {}
  createPost = async (dto: createPostDto, userId: string): Promise<IPost> => {
    if (!dto.content?.trim()) {
      throw new AppError("Post content is required", 400);
    }

    if (!Types.ObjectId.isValid(userId)) {
      throw new AppError("Invalid user ID", 400);
    }

    const post = await this.postRepository.create({
      content: dto.content.trim(),
      userId: new Types.ObjectId(userId),
      commentsCount: dto.commentsCount,
      reactionsCount: dto.reactionsCount,
      allowsComments: dto.allowsComments ?? true,
    });
    const user = await this.userRepository.getOne({ _id: userId });
    post.user = user as IUser;
    return post;
  };

  async getAllPosts(userId: string) {
    if (!Types.ObjectId.isValid(userId)) {
      throw new AppError("Invalid user ID", 400);
    }

    return this.postRepository.findAll({
      userId: new Types.ObjectId(userId),
    });
  }

  async getPostById(postId: string) {
    if (!Types.ObjectId.isValid(postId)) {
      throw new AppError("Invalid post ID", 400);
    }

    const post = await this.postRepository.findById(postId);

    if (!post) {
      throw new AppError("Post not found", 404);
    }

    return post;
  }

  async updatePost(postId: string, userId: string, content: string) {
    if (!Types.ObjectId.isValid(postId)) {
      throw new AppError("Invalid post ID", 400);
    }

    if (!Types.ObjectId.isValid(userId)) {
      throw new AppError("Invalid user ID", 400);
    }

    if (!content?.trim()) {
      throw new AppError("Post content is required", 400);
    }

    const post = await this.postRepository.findById(postId);

    if (!post) {
      throw new AppError("Post not found", 404);
    }

    if (post.userId.toString() !== userId) {
      throw new AppError("You are not allowed to update this post", 403);
    }

    const updatedPost = await this.postRepository.update(
      {
        _id: post._id,
        userId: new Types.ObjectId(userId),
      },
      {
        $set: {
          content: content.trim(),
        },
      },
    );

    return updatedPost;
  }
  async deletePost(postId: string, userId: string) {
    if (!Types.ObjectId.isValid(postId)) {
      throw new AppError("Invalid post ID", 400);
    }

    if (!Types.ObjectId.isValid(userId)) {
      throw new AppError("Invalid user ID", 400);
    }

    const post = await this.postRepository.findById(postId);

    if (!post) {
      throw new AppError("Post not found", 404);
    }

    if (post.userId.toString() !== userId) {
      throw new AppError("You are not allowed to delete this post", 403);
    }

    await this.commentRepository.deleteMany({
      postId: post._id,
    });

    await this.postRepository.delete({
      _id: post._id,
      userId: new Types.ObjectId(userId),
    });

    return { message: "Post deleted successfully" };
  }
}
