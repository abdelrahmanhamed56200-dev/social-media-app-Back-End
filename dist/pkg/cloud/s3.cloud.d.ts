import type { ICloudProvider } from "./cloud.interface.js";
interface S3Config {
    region: string;
    accessKeyId: string;
    secretAccessKey: string;
    bucketName: string;
}
export declare class S3CloudProvider implements ICloudProvider {
    private client;
    private readonly bucketName;
    constructor(config: S3Config);
    deleteFile(key: string): Promise<void>;
    getFile(key: string): Promise<Buffer>;
    uploadFile(file: Express.Multer.File, path: string): Promise<string>;
    generatePresignedUrl(file: Partial<Express.Multer.File>, path: string): Promise<string>;
}
export {};
//# sourceMappingURL=s3.cloud.d.ts.map