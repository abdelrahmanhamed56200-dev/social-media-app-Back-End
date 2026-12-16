import { MailjetProvider } from "../../pkg/notification/mailjet.js";
import { NodemailerProvider } from "../../pkg/notification/nodemailer.js";
import { env } from "../config/env.js";
export const mailProvider = env.mail.provider === "nodemailer" ? new NodemailerProvider(env.mail.config) : new MailjetProvider(env.mail.config);
//# sourceMappingURL=init.js.map