import { z } from "zod";
export const updatePrivacyDto = z
    .object({
    isPrivate: z.boolean(),
})
    .strict();
//# sourceMappingURL=update-privacy.dto.js.map