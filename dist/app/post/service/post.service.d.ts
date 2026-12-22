import { PostRepository } from "../repository/post.repository.js";
import { CommentRepository } from "../../comment/repository/comment.repository.js";
import type { UserRepository } from "../../user/repository/user.repository.js";
import type { IPost } from "../interface/post.interface.js";
import type { createPostDto } from "../dto/post.dto.js";
export declare class PostService {
    private readonly postRepository;
    private readonly commentRepository;
    private readonly userRepository;
    constructor(postRepository: PostRepository, commentRepository: CommentRepository, userRepository: UserRepository);
    createPost: (dto: createPostDto, userId: string) => Promise<IPost>;
    getAllPosts(userId: string): Promise<any>;
    getPostById(postId: string): Promise<any>;
    updatePost(postId: string, userId: string, content: string): Promise<any>;
    deletePost(postId: string, userId: string): Promise<{
        message: string;
    }>;
}
//# sourceMappingURL=post.service.d.ts.map