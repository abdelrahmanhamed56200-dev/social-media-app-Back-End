import type { RequestHandler } from "express";
export declare const allowedFields: {
    readonly images: readonly ["image/png", "image/jpeg"];
    readonly files: readonly ["application/pdf", "application/msword"];
    readonly videos: readonly ["video/mp4"];
    readonly audios: readonly ["audio/mp3"];
};
export declare const fileValidation: (allowedTypes?: readonly string[]) => RequestHandler;
//# sourceMappingURL=file.validation.d.ts.map