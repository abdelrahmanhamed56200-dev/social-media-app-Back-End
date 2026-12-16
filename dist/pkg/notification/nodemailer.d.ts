import type { INotificationProvider } from "./notification.interface.js";
interface INodemailerConfig {
    user: string;
    pass: string;
    host: string;
    port: number;
    fromEmail: string;
}
export declare class NodemailerProvider implements INotificationProvider {
    private client;
    private readonly fromEmail;
    constructor(config: INodemailerConfig);
    send(to: string, title: string, body: string): Promise<void>;
}
export {};
//# sourceMappingURL=nodemailer.d.ts.map