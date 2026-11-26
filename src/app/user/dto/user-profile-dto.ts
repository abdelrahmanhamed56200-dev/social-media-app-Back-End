import { z } from "zod";
import { Gender } from "../../../lib/enum/enum.js";

export const updateProfileDto = z
  .object({
    userName: z.string().trim().min(2).max(20).optional(),
    phoneNumber: z.string().trim().optional(),
    gender: z.enum(Gender).optional(),
  })
  .strict()
  .refine((data) => Object.values(data).some((value) => value !== undefined), {
    message: "At least one field must be provided",
  });

export type UpdateProfileDto = z.infer<typeof updateProfileDto>;
