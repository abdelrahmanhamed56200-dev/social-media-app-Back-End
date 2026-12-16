import type { INotificationProvider } from "./notification.interface.js";
interface IMailjetConfig {
    apiKey: string;
    apiSecret: string;
    fromEmail: string;
    fromName: string;
}
export declare class MailjetProvider implements INotificationProvider {
    private client;
    private readonly fromEmail;
    private readonly fromName;
    constructor(config: IMailjetConfig);
    send(to: string, title: string, body: string): Promise<void>;
}
export {};
//# sourceMappingURL=mailjet.d.ts.map