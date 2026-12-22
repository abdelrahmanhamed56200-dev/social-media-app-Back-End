var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
import { createRequire } from "node:module";
import { injectable } from "tsyringe";
const require = createRequire(import.meta.url);
const { Client } = require("node-mailjet");
let MailjetProvider = class MailjetProvider {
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
};
MailjetProvider = __decorate([
    injectable(),
    __metadata("design:paramtypes", [Object])
], MailjetProvider);
export { MailjetProvider };
//# sourceMappingURL=mailjet.js.map