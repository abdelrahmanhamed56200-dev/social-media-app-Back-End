import { generateAccessToken, generateRefreshToken, verifyRefreshToken, hashRefreshToken, generateTokenFamilyId, } from "../utils/token.js";
import { cacheProvider } from "../../../lib/cache/init.js";
import { mailProvider } from "../../../lib/email/init.js";
import { generateOTPCode } from "../../../lib/utils/otp.js";
import { toSeconds } from "../../../pkg/utils/time.js";
import { userAlreadyExist, userAlreadyVerified, userNotExist, userNotVerified } from "../../user/errors.js";
import userRepository, { UserRepository } from "../../user/repository/user.repository.js";
import { accountPermanentlyLocked, accountUnavailable, couldNotCreateSession, googleAccountUnavailable, invalidCode, invalidEmailOrPassword, invalidOrExpiredRefreshToken, logInAgain, notAvailableForThisLoginMethod, otpExpired, refreshTokenRequired, towStepVerificationIsAlreadyEnabled, } from "../errors.js";
import { comparePassword, hashPassword } from "../utils/hash.js";
import { Provider } from "../../../lib/enum/enum.js";
import { verifyGoogleToken } from "../../../lib/utils/google-auth.js";
import refreshSessionRepository from "../repository/refresh-session.repository.js";
export class AuthService {
    userRepository = userRepository;
    getOtpKey(purpose, email) {
        return `otp:${purpose}:${email.trim().toLowerCase()}`;
    }
    constructor() { }
    async baseFunction(email, code, purpose, fn) {
        const normalizedEmail = email.trim().toLowerCase();
        const user = await this.userRepository.findByEmail(normalizedEmail);
        if (!user || user.isDeleted) {
            throw userNotExist;
        }
        const key = this.getOtpKey(purpose, normalizedEmail);
        const cachedCode = await cacheProvider.get(key);
        if (!cachedCode)
            throw otpExpired;
        if (cachedCode !== code)
            throw invalidCode;
        const result = await fn(user);
        await cacheProvider.del(key);
        return result;
    }
    async issueSession(user) {
        const accessToken = generateAccessToken(user);
        const refreshToken = generateRefreshToken(user);
        const refreshTokenHash = hashRefreshToken(refreshToken);
        const payload = verifyRefreshToken(refreshToken);
        if (!payload.jti || !payload.exp) {
            throw couldNotCreateSession;
        }
        const familyId = generateTokenFamilyId();
        await refreshSessionRepository.createSession({
            userId: user._id,
            tokenHash: refreshTokenHash,
            jti: payload.jti,
            familyId,
            status: "active",
            expiresAt: new Date(payload.exp * 1000),
        });
        return {
            accessToken,
            refreshToken,
        };
    }
    async register(registerDto) {
        const userExist = await this.userRepository.findByEmail(registerDto.email);
        if (userExist)
            throw userAlreadyExist;
        const hashedPassword = await hashPassword(registerDto.password);
        const userData = {
            userName: registerDto.userName,
            email: registerDto.email.trim().toLowerCase(),
            password: hashedPassword,
            ...(registerDto.phoneNumber && {
                phoneNumber: registerDto.phoneNumber,
            }),
            ...(registerDto.gender && {
                gender: registerDto.gender,
            }),
            provider: Provider.LOCAL,
            isVerified: false,
            isDeleted: false,
            twoStepVerification: false,
            isPermanentlyLocked: false,
            failedLoginAttempts: 0,
        };
        const createdUser = await this.userRepository.create(userData);
        const code = generateOTPCode();
        await cacheProvider.set(this.getOtpKey("verify", createdUser.email), code, toSeconds(3, "minutes"));
        await mailProvider.send(createdUser.email, " verification code", `<h4>Your Verification code is ${code}</h4>`);
        return createdUser;
    }
    async verifyAccount(email, code) {
        return this.baseFunction(email, code, "verify", async (user) => {
            if (user.isVerified) {
                throw userAlreadyVerified;
            }
            return userRepository.update({ _id: user._id }, { $set: { isVerified: true } });
        });
    }
    async sendEnable2StepOtp(userId) {
        const user = await userRepository.findById(userId);
        if (!user)
            throw userNotExist;
        if (user.twoStepVerification) {
            throw towStepVerificationIsAlreadyEnabled;
        }
        const code = generateOTPCode();
        await cacheProvider.set(this.getOtpKey("enable-2step", user.email), code, toSeconds(3, "minutes"));
        await mailProvider.send(user.email, "Enable 2-Step Verification", `<h3>Your verification code is ${code}</h3>`);
    }
    async enable2stepVerification(userId, code) {
        const user = await userRepository.findById(userId);
        if (!user)
            throw userNotExist;
        if (user.twoStepVerification) {
            throw towStepVerificationIsAlreadyEnabled;
        }
        const key = this.getOtpKey("enable-2step", user.email);
        const cachedCode = await cacheProvider.get(key);
        if (!cachedCode)
            throw otpExpired;
        if (cachedCode !== code)
            throw invalidCode;
        const updatedUser = await userRepository.update({ _id: user._id }, { $set: { twoStepVerification: true } });
        await cacheProvider.del(key);
        return updatedUser;
    }
    async verifyCodeToLogin(email, code) {
        return this.baseFunction(email, code, "login", async (user) => {
            if (!user.isVerified)
                throw userNotVerified;
            if (user.isPermanentlyLocked) {
                throw accountPermanentlyLocked;
            }
            return this.issueSession(user);
        });
    }
    async login(email, password) {
        const normalizedEmail = email.trim().toLowerCase();
        const user = await userRepository.findUserForLogin(normalizedEmail);
        if (!user) {
            throw invalidEmailOrPassword;
        }
        if (user.isPermanentlyLocked) {
            throw accountPermanentlyLocked;
        }
        if (user.provider !== "local" || !user.password) {
            throw invalidEmailOrPassword;
        }
        const match = await comparePassword(password, user.password);
        if (!match) {
            const updatedUser = await userRepository.incrementFailedLoginAttempts(user._id.toString());
            if (updatedUser?.isPermanentlyLocked) {
                throw accountPermanentlyLocked;
            }
            if (!updatedUser) {
                const latestUser = await userRepository.findByEmail(normalizedEmail);
                if (!latestUser || latestUser.isPermanentlyLocked) {
                    throw accountPermanentlyLocked;
                }
            }
            throw invalidEmailOrPassword;
        }
        if (!user.isVerified) {
            throw userNotVerified;
        }
        await userRepository.resetFailedLoginAttempts(user._id.toString());
        if (user.twoStepVerification) {
            const code = generateOTPCode();
            await cacheProvider.set(this.getOtpKey("login", normalizedEmail), code, toSeconds(3, "minutes"));
            await mailProvider.send(normalizedEmail, "2 step verification email code", `<h3>Your OTP to Login is ${code}</h3>`);
            return { requiresOtp: true };
        }
        return this.issueSession(user);
    }
    async sendOtp(email) {
        const normalizedEmail = email.trim().toLowerCase();
        const user = await userRepository.findByEmail(normalizedEmail);
        if (!user || user.isDeleted) {
            throw userNotExist;
        }
        if (user.provider !== "local") {
            throw notAvailableForThisLoginMethod;
        }
        const code = generateOTPCode();
        await cacheProvider.set(this.getOtpKey("reset", normalizedEmail), code, toSeconds(3, "minutes"));
        await mailProvider.send(normalizedEmail, "Password reset code", `<p>Your password reset code is ${code}</p>`);
    }
    async resetPassword(email, code, newPassword) {
        return this.baseFunction(email, code, "reset", async (user) => {
            const hashedPassword = await hashPassword(newPassword);
            await userRepository.update({ _id: user._id }, { $set: { password: hashedPassword } });
            await refreshSessionRepository.revokeAllUserSessions(user._id.toString());
            await userRepository.resetFailedLoginAttempts(user._id.toString());
        });
    }
    async loginWithGoogle(idToken) {
        const payload = await verifyGoogleToken(idToken);
        if (!payload?.email) {
            throw googleAccountUnavailable;
        }
        const email = payload.email.trim().toLowerCase();
        let user = await userRepository.findByEmail(email);
        if (!user) {
            user = await userRepository.create({
                userName: payload.name ?? email.split("@")[0],
                email,
                provider: Provider.GOOGLE,
                isVerified: true,
                isDeleted: false,
                twoStepVerification: false,
                isPermanentlyLocked: false,
                failedLoginAttempts: 0,
            });
        }
        if (user.isDeleted) {
            throw accountUnavailable;
        }
        if (user.isPermanentlyLocked) {
            throw accountPermanentlyLocked;
        }
        if (!user.isVerified) {
            throw userNotVerified;
        }
        return this.issueSession(user);
    }
    async refreshSession(refreshToken) {
        if (!refreshToken) {
            throw refreshTokenRequired;
        }
        let payload;
        try {
            payload = verifyRefreshToken(refreshToken);
        }
        catch {
            throw invalidOrExpiredRefreshToken;
        }
        if (!payload.jti || !payload.exp) {
            throw invalidOrExpiredRefreshToken;
        }
        const session = await refreshSessionRepository.findByJti(payload.jti);
        if (!session) {
            throw invalidOrExpiredRefreshToken;
        }
        const oldHash = hashRefreshToken(refreshToken);
        if (session.status === "rotated") {
            if (session.tokenHash === oldHash) {
                await refreshSessionRepository.revokeFamily(session.familyId);
                throw logInAgain;
            }
            throw invalidOrExpiredRefreshToken;
        }
        if (session.status !== "active" || session.expiresAt.getTime() <= Date.now() || session.tokenHash !== oldHash) {
            throw invalidOrExpiredRefreshToken;
        }
        const user = await this.userRepository.findById(payload.id);
        if (!user || user.isDeleted || user.isPermanentlyLocked || user._id.toString() !== session.userId.toString()) {
            throw invalidOrExpiredRefreshToken;
        }
        const newAccessToken = generateAccessToken(user);
        const newRefreshToken = generateRefreshToken(user);
        const newPayload = verifyRefreshToken(newRefreshToken);
        if (!newPayload.jti || !newPayload.exp) {
            throw couldNotCreateSession;
        }
        const newSession = {
            userId: user._id,
            tokenHash: hashRefreshToken(newRefreshToken),
            jti: newPayload.jti,
            familyId: session.familyId,
            status: "active",
            expiresAt: new Date(newPayload.exp * 1000),
            ...(session.deviceInfo && {
                deviceInfo: session.deviceInfo,
            }),
        };
        const rotatedSession = await refreshSessionRepository.rotateSession(session._id.toString(), newSession);
        if (!rotatedSession) {
            const latestSession = await refreshSessionRepository.findByJti(payload.jti);
            if (latestSession?.status === "rotated") {
                await refreshSessionRepository.revokeFamily(latestSession.familyId);
            }
            throw logInAgain;
        }
        return {
            accessToken: newAccessToken,
            refreshToken: newRefreshToken,
        };
    }
    async logout(refreshToken) {
        if (!refreshToken) {
            return;
        }
        let payload;
        try {
            payload = verifyRefreshToken(refreshToken);
        }
        catch {
            return;
        }
        if (!payload.jti) {
            return;
        }
        const session = await refreshSessionRepository.findByJti(payload.jti);
        if (!session) {
            return;
        }
        const tokenHash = hashRefreshToken(refreshToken);
        if (session.userId.toString() !== payload.id || session.tokenHash !== tokenHash || session.status !== "active") {
            return;
        }
        await refreshSessionRepository.revokeSession(session._id.toString());
    }
}
export default new AuthService();
//# sourceMappingURL=auth.service.js.map