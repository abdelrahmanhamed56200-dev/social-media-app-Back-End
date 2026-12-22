import { z } from "zod";

export const createPostDto = z.object({
  content: z.string().trim().min(1).max(200),
  allowsComments: z.boolean().optional(),
});

export type CreatePostDto = z.infer<typeof createPostDto>;

export const updatePostDto = z.object({
  content: z.string().trim().min(1).max(200),
});

export type UpdatePostDto = z.infer<typeof updatePostDto>;
