import { Types } from "mongoose";
import { AppError } from "../../../lib/error/error.js";
import postRepository from "../repository/post.repository.js";
import commentRepository from "../../comment/repository/comment.repository.js";

export class PostService {
  async createPost(content: string, userId: string) {
    if (!content?.trim()) {
      throw new AppError("Post content is required", 400);
    }

    if (!Types.ObjectId.isValid(userId)) {
      throw new AppError("Invalid user ID", 400);
    }

    return postRepository.create({
      content: content.trim(),
      userId: new Types.ObjectId(userId),
      commentsCount: 0,
      reactionsCount: 0,
      allowsComments: true,
    });
  }

  async getAllPosts(userId: string) {
    if (!Types.ObjectId.isValid(userId)) {
      throw new AppError("Invalid user ID", 400);
    }

    return postRepository.findAll({
      userId: new Types.ObjectId(userId),
    });
  }

  async getPostById(postId: string) {
    if (!Types.ObjectId.isValid(postId)) {
      throw new AppError("Invalid post ID", 400);
    }

    const post = await postRepository.findById(postId);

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

    const post = await postRepository.findById(postId);

    if (!post) {
      throw new AppError("Post not found", 404);
    }

    if (post.userId.toString() !== userId) {
      throw new AppError("You are not allowed to update this post", 403);
    }

    const updatedPost = await postRepository.update(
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

    const post = await postRepository.findById(postId);

    if (!post) {
      throw new AppError("Post not found", 404);
    }

    if (post.userId.toString() !== userId) {
      throw new AppError("You are not allowed to delete this post", 403);
    }

    await commentRepository.deleteMany({
      postId: post._id,
    });

    await postRepository.delete({
      _id: post._id,
      userId: new Types.ObjectId(userId),
    });

    return { message: "Post deleted successfully" };
  }
}

export default new PostService();
