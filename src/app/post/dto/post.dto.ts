import { z } from "zod";

export interface createPostDto {
  userId: string;
  content: string;
  commentsCount: number;
  reactionsCount: number;
  allowsComments: boolean;
}

export const updatePostDto = z.object({
  content: z.string().trim().min(1).max(200),
});
