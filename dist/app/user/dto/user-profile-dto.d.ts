import { z } from "zod";
import { Gender } from "../../../lib/enum/enum.js";
export declare const updateProfileDto: z.ZodObject<{
    userName: z.ZodOptional<z.ZodString>;
    phoneNumber: z.ZodOptional<z.ZodString>;
    gender: z.ZodOptional<z.ZodEnum<typeof Gender>>;
}, z.core.$strict>;
export type UpdateProfileDto = z.infer<typeof updateProfileDto>;
//# sourceMappingURL=user-profile-dto.d.ts.map