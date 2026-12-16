import { createTransport, type Transporter } from "nodemailer";
import type { INotificationProvider } from "./notification.interface.js";
import { injectable } from "tsyringe";

interface INodemailerConfig {
  user: string;
  pass: string;
  host: string;
  port: number;
  fromEmail: string;
}
@injectable()
export class NodemailerProvider implements INotificationProvider {
  private client: Transporter;
  private readonly fromEmail: string;

  constructor(config: INodemailerConfig) {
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
  async send(to: string, title: string, body: string) {
    await this.client.sendMail({
      from: this.fromEmail,
      to: to,
      subject: title,
      html: body,
    });
  }
}
