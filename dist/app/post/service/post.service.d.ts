export declare class PostService {
    createPost(content: string, userId: string): Promise<any>;
    getAllPosts(userId: string): Promise<any>;
    getPostById(postId: string): Promise<any>;
    updatePost(postId: string, userId: string, content: string): Promise<any>;
    deletePost(postId: string, userId: string): Promise<{
        message: string;
    }>;
}
declare const _default: PostService;
export default _default;
//# sourceMappingURL=post.service.d.ts.map