import { createRequire } from "node:module";
const require = createRequire(import.meta.url);
const { Client } = require("node-mailjet");
export class MailjetProvider {
    client;
    fromEmail;
    fromName;
    constructor(config) {
        this.client = new Client({
            apiKey: config.apiKey,
            apiSecret: config.apiSecret,
        });
        this.fromName = config.fromName;
        this.fromEmail = config.fromEmail;
    }
    async send(to, title, body) {
        await this.client.post("send", { version: "v3.1" }).request({
            Messages: [
                {
                    From: {
                        Email: this.fromEmail,
                        Name: this.fromName,
                    },
                    To: [
                        {
                            Email: to,
                        },
                    ],
                    Subject: title,
                    HTMLPart: body,
                },
            ],
        });
    }
}
//# sourceMappingURL=mailjet.js.map