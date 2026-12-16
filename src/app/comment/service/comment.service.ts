import { Types } from "mongoose";
import { AppError } from "../../../lib/error/error.js";
import { CommentRepository } from "../repository/comment.repository.js";
import { PostRepository } from "../../post/repository/post.repository.js";
import { inject, injectable } from "tsyringe";
import { TOKENS } from "../../../lib/di/tokens.js";

@injectable()
export class CommentService {
  constructor(
    @inject(TOKENS.PostRepository) private readonly postRepository: PostRepository,
    @inject(TOKENS.CommentRepository) private readonly commentRepository: CommentRepository,
  ) {}
  async createComment(content: string, postId: string, userId: string) {
    if (!Types.ObjectId.isValid(postId)) {
      throw new AppError("Invalid post ID", 400);
    }

    if (!Types.ObjectId.isValid(userId)) {
      throw new AppError("Invalid user ID", 400);
    }

    if (!content?.trim()) {
      throw new AppError("Comment content is required", 400);
    }

    const post = await this.postRepository.findById(postId);

    if (!post) {
      throw new AppError("Post not found", 404);
    }

    if (!post.allowsComments) {
      throw new AppError("Comments are disabled for this post", 403);
    }

    const comment = await this.commentRepository.create({
      content: content.trim(),
      userId: new Types.ObjectId(userId),
      postId: new Types.ObjectId(postId),
    });

    await this.postRepository.update({ _id: post._id }, { $inc: { commentsCount: 1 } });

    return comment;
  }

  async getPostComments(postId: string) {
    if (!Types.ObjectId.isValid(postId)) {
      throw new AppError("Invalid post ID", 400);
    }

    const post = await this.postRepository.findById(postId);

    if (!post) {
      throw new AppError("Post not found", 404);
    }

    return this.commentRepository.findAll({
      postId: new Types.ObjectId(postId),
    });
  }

  async getCommentById(commentId: string) {
    if (!Types.ObjectId.isValid(commentId)) {
      throw new AppError("Invalid comment ID", 400);
    }

    const comment = await this.commentRepository.findById(commentId);

    if (!comment) {
      throw new AppError("Comment not found", 404);
    }

    return comment;
  }

  async updateComment(commentId: string, userId: string, content: string) {
    if (!Types.ObjectId.isValid(commentId)) {
      throw new AppError("Invalid comment ID", 400);
    }

    if (!Types.ObjectId.isValid(userId)) {
      throw new AppError("Invalid user ID", 400);
    }

    if (!content?.trim()) {
      throw new AppError("Comment content is required", 400);
    }

    const comment = await this.commentRepository.findById(commentId);

    if (!comment) {
      throw new AppError("Comment not found", 404);
    }

    if (comment.userId.toString() !== userId) {
      throw new AppError("You are not allowed to update this comment", 403);
    }

    return this.commentRepository.update(
      {
        _id: comment._id,
        userId: new Types.ObjectId(userId),
      },
      {
        $set: {
          content: content.trim(),
        },
      },
    );
  }

  async deleteComment(commentId: string, userId: string) {
    if (!Types.ObjectId.isValid(commentId)) {
      throw new AppError("Invalid comment ID", 400);
    }

    if (!Types.ObjectId.isValid(userId)) {
      throw new AppError("Invalid user ID", 400);
    }

    const comment = await this.commentRepository.findById(commentId);

    if (!comment) {
      throw new AppError("Comment not found", 404);
    }

    const post = await this.postRepository.findById(comment.postId.toString());

    const isCommentOwner = comment.userId.toString() === userId;

    const isPostOwner = post?.userId.toString() === userId;

    if (!isCommentOwner && !isPostOwner) {
      throw new AppError("You are not allowed to delete this comment", 403);
    }

    const result = await this.commentRepository.delete({
      _id: comment._id,
    });

    if (result.deletedCount > 0 && post) {
      await this.postRepository.update(
        {
          _id: post._id,
          commentsCount: { $gt: 0 },
        },
        {
          $inc: { commentsCount: -1 },
        },
      );
    }

    return {
      message: "Comment deleted successfully",
    };
  }
}
