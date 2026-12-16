import "dotenv/config";
import { z } from "zod";
const optionalText = z.preprocess((value) => (value === "" ? undefined : value), z.string().trim().optional());
const optionalEmail = z.preprocess((value) => (value === "" ? undefined : value), z.email().optional());
const commonSchema = z.object({
    PORT: z.coerce.number().int().positive().default(3000),
    MONGODB_URL: z.string().trim().min(1),
    JWT_SECRET: z.string().trim().min(32),
    JWT_REFRESH_SECRET: z.string().trim().min(32),
    GOOGLE_WEB_OAUTH_CLIENT_ID: optionalText,
    REDIS_HOST: z.string().default("127.0.0.1"),
    REDIS_PORT: z.coerce.number().int().positive().default(6379),
    REDIS_PASSWORD: optionalText,
    //   REDIS_URL: z.string().trim().url().optional(),
    S3_REGION: z.string().trim().min(1),
    S3_BUCKET_NAME: z.string().trim().min(1),
    S3_ACCESS_KEY: z.string().trim().min(1),
    S3_SECRET_KEY: z.string().trim().min(1),
});
const schema = z.discriminatedUnion("MAIL_PROVIDER", [
    z.object({
        ...commonSchema.shape,
        MAIL_PROVIDER: z.literal("nodemailer"),
        MAIL_USER: z.string().trim().min(1),
        MAIL_PASS: z.string().trim().min(1),
        MAIL_HOST: z.string().trim().min(1),
        MAIL_PORT: z.coerce.number().int().positive().default(465),
        MAIL_FROM_EMAIL: z.email(),
    }),
    z.object({
        ...commonSchema.shape,
        MAIL_PROVIDER: z.literal("mailjet"),
        MAILJET_API_KEY: z.string().trim().min(1),
        MAILJET_SECRET_KEY: z.string().trim().min(1),
        MAILJET_FROM_EMAIL: z.email(),
        MAILJET_FROM_NAME: z.string().trim().min(1),
    }),
]);
const parsed = schema.parse(process.env);
export const env = {
    port: parsed.PORT,
    db: {
        url: parsed.MONGODB_URL,
    },
    google: {
        webClientId: parsed.GOOGLE_WEB_OAUTH_CLIENT_ID,
    },
    redis: {
        host: parsed.REDIS_HOST,
        port: parsed.REDIS_PORT,
        password: parsed.REDIS_PASSWORD,
        // url: parsed.REDIS_URL,
    },
    jwt: {
        secret: parsed.JWT_SECRET,
        refreshSecret: parsed.JWT_REFRESH_SECRET,
    },
    aws: {
        accessKey: parsed.S3_ACCESS_KEY,
        secretKey: parsed.S3_SECRET_KEY,
        region: parsed.S3_REGION,
        bucketName: parsed.S3_BUCKET_NAME,
    },
    mail: parsed.MAIL_PROVIDER === "nodemailer"
        ? {
            provider: "nodemailer",
            config: {
                user: parsed.MAIL_USER,
                pass: parsed.MAIL_PASS,
                host: parsed.MAIL_HOST,
                port: parsed.MAIL_PORT,
                fromEmail: parsed.MAIL_FROM_EMAIL,
            },
        }
        : {
            provider: "mailjet",
            config: {
                apiKey: parsed.MAILJET_API_KEY,
                apiSecret: parsed.MAILJET_SECRET_KEY,
                fromEmail: parsed.MAILJET_FROM_EMAIL,
                fromName: parsed.MAILJET_FROM_NAME,
            },
        },
};
//# sourceMappingURL=env.js.map