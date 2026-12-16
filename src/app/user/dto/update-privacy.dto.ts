import { z } from "zod";

export const updatePrivacyDto = z
  .object({
    isPrivate: z.boolean(),
  })
  .strict();
