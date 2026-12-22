import { CommentRepository } from "../repository/comment.repository.js";
import { PostRepository } from "../../post/repository/post.repository.js";
export declare class CommentService {
    private readonly postRepository;
    private readonly commentRepository;
    constructor(postRepository: PostRepository, commentRepository: CommentRepository);
    createComment(content: string, postId: string, userId: string): Promise<any>;
    getPostComments(postId: string): Promise<any>;
    getCommentById(commentId: string): Promise<any>;
    updateComment(commentId: string, userId: string, content: string): Promise<any>;
    deleteComment(commentId: string, userId: string): Promise<{
        message: string;
    }>;
}
//# sourceMappingURL=comment.service.d.ts.map