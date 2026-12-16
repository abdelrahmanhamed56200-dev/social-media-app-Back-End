import { createTransport } from "nodemailer";
export class NodemailerProvider {
    client;
    fromEmail;
    constructor(config) {
        this.client = createTransport({
            host: config.host,
            port: config.port,
            secure: config.port === 465,
            auth: {
                user: config.user,
                pass: config.pass,
            },
            // tls: {rejectUnauthorized: false}
        });
        this.fromEmail = config.fromEmail;
    }
    async send(to, title, body) {
        await this.client.sendMail({
            from: this.fromEmail,
            to: to,
            subject: title,
            html: body,
        });
    }
}
//# sourceMappingURL=nodemailer.js.map