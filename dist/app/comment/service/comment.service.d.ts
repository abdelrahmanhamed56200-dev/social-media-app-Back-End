export declare class CommentService {
    createComment(content: string, postId: string, userId: string): Promise<any>;
    getPostComments(postId: string): Promise<any>;
    getCommentById(commentId: string): Promise<any>;
    updateComment(commentId: string, userId: string, content: string): Promise<any>;
    deleteComment(commentId: string, userId: string): Promise<{
        message: string;
    }>;
}
declare const _default: CommentService;
export default _default;
//# sourceMappingURL=comment.service.d.ts.map