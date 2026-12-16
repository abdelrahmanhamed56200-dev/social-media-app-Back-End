import { z } from "zod";
export const createPostDto = z.object({
    content: z.string().trim().min(1).max(200),
});
export const updatePostDto = z.object({
    content: z.string().trim().min(1).max(200),
});
//# sourceMappingURL=post.dto.js.map