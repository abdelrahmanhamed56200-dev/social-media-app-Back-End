import { z } from "zod";
export interface createPostDto {
    userId: string;
    content: string;
    commentsCount: number;
    reactionsCount: number;
    allowsComments: boolean;
}
export declare const createPostDto: z.ZodObject<{
    content: z.ZodString;
    allowsComments: z.ZodOptional<z.ZodBoolean>;
}, z.core.$strip>;
export type CreatePostDto = z.infer<typeof createPostDto>;
export declare const updatePostDto: z.ZodObject<{
    content: z.ZodString;
}, z.core.$strip>;
//# sourceMappingURL=post.dto.d.ts.map