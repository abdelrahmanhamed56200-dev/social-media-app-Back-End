var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
import { DeleteObjectCommand, PutObjectCommand, S3Client } from "@aws-sdk/client-s3";
import { getSignedUrl } from "@aws-sdk/s3-request-presigner";
import { toSeconds } from "../utils/time.js";
import { injectable } from "tsyringe";
let S3CloudProvider = class S3CloudProvider {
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
};
S3CloudProvider = __decorate([
    injectable(),
    __metadata("design:paramtypes", [Object])
], S3CloudProvider);
export { S3CloudProvider };
//# sourceMappingURL=s3.cloud.js.map