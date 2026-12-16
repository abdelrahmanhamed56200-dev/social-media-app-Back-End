import { DeleteObjectCommand, GetObjectCommand, PutObjectCommand, S3Client } from "@aws-sdk/client-s3";
import { getSignedUrl } from "@aws-sdk/s3-request-presigner";
import { toSeconds } from "../utils/time.js";
export class S3CloudProvider {
    client;
    bucketName;
    constructor(config) {
        this.client = new S3Client({
            region: config.region,
            credentials: {
                accessKeyId: config.accessKeyId,
                secretAccessKey: config.secretAccessKey,
            },
        });
        this.bucketName = config.bucketName;
    }
    async deleteFile(key) {
        const command = new DeleteObjectCommand({
            Bucket: this.bucketName,
            Key: key,
        });
        await this.client.send(command);
    }
    getFile(key) {
        // const command = new GetObjectCommand({
        //       Bucket: this.bucketName,
        //       Key: key,
        // })
        //     return this.client.send(command).then((res) => res.Body as Buffer);
        return Promise.resolve(new Buffer("dd"));
    }
    async uploadFile(file, path) {
        const command = new PutObjectCommand({
            Bucket: this.bucketName,
            Body: file.buffer,
            ContentType: file.mimetype,
            Key: `${path}/${new Date().toISOString()}-${file.originalname}`,
        });
        await this.client.send(command);
        return command.input.Key;
    }
    async generatePresignedUrl(file, path) {
        const command = new PutObjectCommand({
            Bucket: this.bucketName,
            Key: `${path}/${file.originalname}`,
            ContentType: file.mimetype,
        });
        return await getSignedUrl(this.client, command, { expiresIn: toSeconds(1, "minutes") });
    }
}
//# sourceMappingURL=s3.cloud.js.map