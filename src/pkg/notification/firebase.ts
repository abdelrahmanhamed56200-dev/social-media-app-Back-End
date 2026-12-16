import { cert, initializeApp, type App } from "firebase-admin/app";
import { getMessaging, type Message } from "firebase-admin/messaging";
import { injectable } from "tsyringe";

@injectable()
export class FirebaseProvider {
  private readonly client: App;

  constructor(config: any) {
    this.client = initializeApp({
      credential: cert(config),
    });
  }
  async send(to: string, title: string, body: string): Promise<void> {
    const message: Message = {
      notification: {
        title: title,
        body: body,
      },
      token: to,
    };
    await getMessaging(this.client).send(message);
  }
}
