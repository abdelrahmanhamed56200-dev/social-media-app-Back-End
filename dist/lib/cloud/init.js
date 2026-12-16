import { S3CloudProvider } from "../../pkg/cloud/s3.cloud.js";
import { env } from "../config/env.js";
export const s3CloudProvider = new S3CloudProvider({
    region: env.aws.region,
    accessKeyId: env.aws.accessKey,
    secretAccessKey: env.aws.secretKey,
    bucketName: env.aws.bucketName,
});
//# sourceMappingURL=init.js.map