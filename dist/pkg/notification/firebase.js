import { cert, initializeApp } from "firebase-admin/app";
import { getMessaging } from "firebase-admin/messaging";
export class FirebaseProvider {
    client;
    constructor(config) {
        this.client = initializeApp({
            credential: cert(config),
        });
    }
    async send(to, title, body) {
        const message = {
            notification: {
                title: title,
                body: body,
            },
            token: to,
        };
        await getMessaging(this.client).send(message);
    }
}
//# sourceMappingURL=firebase.js.map