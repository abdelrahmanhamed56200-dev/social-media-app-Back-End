import "dotenv/config";
export declare const env: {
    port: number;
    db: {
        url: string;
    };
    google: {
        webClientId: string | undefined;
    };
    redis: {
        host: string;
        port: number;
        password: string | undefined;
    };
    jwt: {
        secret: string;
        refreshSecret: string;
    };
    aws: {
        accessKey: string;
        secretKey: string;
        region: string;
        bucketName: string;
    };
    mail: {
        provider: "nodemailer";
        config: {
            user: string;
            pass: string;
            host: string;
            port: number;
            fromEmail: string;
            apiKey?: never;
            apiSecret?: never;
            fromName?: never;
        };
    } | {
        provider: "mailjet";
        config: {
            apiKey: string;
            apiSecret: string;
            fromEmail: string;
            fromName: string;
            user?: never;
            pass?: never;
            host?: never;
            port?: never;
        };
    };
};
//# sourceMappingURL=env.d.ts.map