import { createRequire } from "node:module";
import type { Client as MailjetClient } from "node-mailjet";
import type { INotificationProvider } from "./notification.interface.js";
import { injectable } from "tsyringe";

const require = createRequire(import.meta.url);
const { Client } = require("node-mailjet") as {
  Client: new (config: { apiKey: string; apiSecret: string }) => MailjetClient;
};
interface IMailjetConfig {
  apiKey: string;
  apiSecret: string;
  fromEmail: string;
  fromName: string;
}

@injectable()
export class MailjetProvider implements INotificationProvider {
  private client: MailjetClient;
  private readonly fromEmail: string;
  private readonly fromName: string;

  constructor(config: IMailjetConfig) {
    this.client = new Client({
      apiKey: config.apiKey,
      apiSecret: config.apiSecret,
    });
    this.fromName = config.fromName;
    this.fromEmail = config.fromEmail;
  }
  async send(to: string, title: string, body: string) {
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
