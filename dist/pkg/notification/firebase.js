var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
import { cert, initializeApp } from "firebase-admin/app";
import { getMessaging } from "firebase-admin/messaging";
import { injectable } from "tsyringe";
let FirebaseProvider = class FirebaseProvider {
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
};
FirebaseProvider = __decorate([
    injectable(),
    __metadata("design:paramtypes", [Object])
], FirebaseProvider);
export { FirebaseProvider };
//# sourceMappingURL=firebase.js.map