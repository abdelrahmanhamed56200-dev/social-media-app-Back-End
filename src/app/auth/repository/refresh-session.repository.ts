import { RefreshSession } from "../model/refresh-session.model.js";
import type { IRefreshSession } from "../interface/refresh-session.interface.js";
import mongoose, { type HydratedDocument } from "mongoose";
import { injectable } from "tsyringe";

@injectable()
export class RefreshSessionRepository {
  async createSession(data: IRefreshSession) {
    return RefreshSession.create(data);
  }

  async findByJti(jti: string) {
    return RefreshSession.findOne({ jti });
  }

  async findActiveSession(jti: string) {
    return RefreshSession.findOne({
      jti,
      status: "active",
      expiresAt: { $gt: new Date() },
    });
  }

  async revokeSession(sessionId: string) {
    return RefreshSession.findByIdAndUpdate(sessionId, { $set: { status: "revoked" } }, { new: true });
  }

  async revokeFamily(familyId: string) {
    return RefreshSession.updateMany({ familyId, status: { $ne: "revoked" } }, { $set: { status: "revoked" } });
  }

  async revokeAllUserSessions(userId: string) {
    return RefreshSession.updateMany(
      {
        userId,
        status: "active",
      },
      {
        $set: {
          status: "revoked",
        },
      },
    );
  }

  async rotateSession(sessionId: string, newSession: IRefreshSession) {
    const transaction = await mongoose.startSession();

    let createdSession: HydratedDocument<IRefreshSession> | null = null;

    try {
      await transaction.withTransaction(async () => {
        // 1. Change the old session status atomically.
        const oldSession = await RefreshSession.findOneAndUpdate(
          {
            _id: sessionId,
            status: "active",
          },
          {
            $set: {
              status: "rotated",
            },
          },
          {
            new: true,
            session: transaction,
          },
        );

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

        await RefreshSession.updateOne(
          {
            _id: oldSession._id,
          },
          {
            $set: {
              replacedBy: newCreatedSession._id,
            },
          },
          {
            session: transaction,
          },
        );

        createdSession = newCreatedSession;
      });

      return createdSession;
    } finally {
      await transaction.endSession();
    }
  }
}
