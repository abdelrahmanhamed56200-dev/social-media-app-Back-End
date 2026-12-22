var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
import { RefreshSession } from "../model/refresh-session.model.js";
import mongoose, {} from "mongoose";
import { injectable } from "tsyringe";
let RefreshSessionRepository = class RefreshSessionRepository {
    async createSession(data) {
        return RefreshSession.create(data);
    }
    async findByJti(jti) {
        return RefreshSession.findOne({ jti });
    }
    async findActiveSession(jti) {
        return RefreshSession.findOne({
            jti,
            status: "active",
            expiresAt: { $gt: new Date() },
        });
    }
    async revokeSession(sessionId) {
        return RefreshSession.findByIdAndUpdate(sessionId, { $set: { status: "revoked" } }, { new: true });
    }
    async revokeFamily(familyId) {
        return RefreshSession.updateMany({ familyId, status: { $ne: "revoked" } }, { $set: { status: "revoked" } });
    }
    async revokeAllUserSessions(userId) {
        return RefreshSession.updateMany({
            userId,
            status: "active",
        }, {
            $set: {
                status: "revoked",
            },
        });
    }
    async rotateSession(sessionId, newSession) {
        const transaction = await mongoose.startSession();
        let createdSession = null;
        try {
            await transaction.withTransaction(async () => {
                // 1. Change the old session status atomically.
                const oldSession = await RefreshSession.findOneAndUpdate({
                    _id: sessionId,
                    status: "active",
                }, {
                    $set: {
                        status: "rotated",
                    },
                }, {
                    new: true,
                    session: transaction,
                });
                if (!oldSession) {
                    return;
                }
                // 2. Create the new session.
                const [newCreatedSession] = await RefreshSession.create([newSession], {
                    session: transaction,
                });
                if (!newCreatedSession) {
                    throw new Error("Failed to create refresh session");
                }
                await RefreshSession.updateOne({
                    _id: oldSession._id,
                }, {
                    $set: {
                        replacedBy: newCreatedSession._id,
                    },
                }, {
                    session: transaction,
                });
                createdSession = newCreatedSession;
            });
            return createdSession;
        }
        finally {
            await transaction.endSession();
        }
    }
};
RefreshSessionRepository = __decorate([
    injectable()
], RefreshSessionRepository);
export { RefreshSessionRepository };
//# sourceMappingURL=refresh-session.repository.js.map