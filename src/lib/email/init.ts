import { MailjetProvider } from "../../pkg/email/mailjet.js";
import { NodemailerProvider } from "../../pkg/email/nodemailer.js";
import { env } from "../config/env.js";

export const mailProvider =
  env.mail.provider === "nodemailer" ? new NodemailerProvider(env.mail.config) : new MailjetProvider(env.mail.config);
