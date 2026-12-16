import { z } from "zod";
export const createCommentDto = z.object({
    content: z.string().trim().min(1),
});
export const updateCommentDto = z.object({
    content: z.string().trim().min(1),
});
//# sourceMappingURL=comment.dto.js.map