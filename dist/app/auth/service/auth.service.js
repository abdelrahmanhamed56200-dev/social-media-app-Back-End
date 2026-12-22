var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
import { generateAccessToken, generateRefreshToken, verifyRefreshToken, hashRefreshToken, generateTokenFamilyId, } from "../utils/token.js";
import { cacheProvider } from "../../../lib/cache/init.js";
import { mailProvider } from "../../../lib/email/init.js";
import { generateOTPCode } from "../../../lib/utils/otp.js";
import { toSeconds } from "../../../pkg/utils/time.js";
import { userAlreadyExist, userAlreadyVerified, userNotExist, userNotVerified } from "../../user/errors.js";
import { UserRepository } from "../../user/repository/user.repository.js";
import { accountPermanentlyLocked, accountUnavailable, couldNotCreateSession, googleAccountUnavailable, invalidCode, invalidEmailOrPassword, invalidOrExpiredRefreshToken, logInAgain, notAvailableForThisLoginMethod, otpExpired, refreshTokenRequired, towStepVerificationIsAlreadyEnabled, } from "../errors.js";
import { comparePassword, hashPassword } from "../utils/hash.js";
import { Provider } from "../../../lib/enum/enum.js";
import { verifyGoogleToken } from "../../../lib/utils/google-auth.js";
import { RefreshSessionRepository } from "../repository/refresh-session.repository.js";
import { inject, injectable } from "tsyringe";
import { TOKENS } from "../../../lib/di/tokens.js";
let AuthService = class AuthService {
    userRepository;
    mailProvider;
    refreshSessionRepository;
    constructor(userRepository, mailProvider, refreshSessionRepository) {
        this.userRepository = userRepository;
        this.mailProvider = mailProvider;
        this.refreshSessionRepository = refreshSessionRepository;
    }
    getOtpKey(purpose, email) {
        return `otp:${purpose}:${email.trim().toLowerCase()}`;
    }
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
        await this.refreshSessionRepository.createSession({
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
        await this.mailProvider.send(createdUser.email, " verification code", `<h4>Your Verification code is ${code}</h4>`);
        return createdUser;
    }
    async verifyAccount(email, code) {
        return this.baseFunction(email, code, "verify", async (user) => {
            if (user.isVerified) {
                throw userAlreadyVerified;
            }
            return this.userRepository.update({ _id: user._id }, { $set: { isVerified: true } });
        });
    }
    async sendEnable2StepOtp(userId) {
        const user = await this.userRepository.findById(userId);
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
        const user = await this.userRepository.findById(userId);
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
        const updatedUser = await this.userRepository.update({ _id: user._id }, { $set: { twoStepVerification: true } });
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
        const user = await this.userRepository.findUserForLogin(normalizedEmail);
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
            const updatedUser = await this.userRepository.incrementFailedLoginAttempts(user._id.toString());
            if (updatedUser?.isPermanentlyLocked) {
                throw accountPermanentlyLocked;
            }
            if (!updatedUser) {
                const latestUser = await this.userRepository.findByEmail(normalizedEmail);
                if (!latestUser || latestUser.isPermanentlyLocked) {
                    throw accountPermanentlyLocked;
                }
            }
            throw invalidEmailOrPassword;
        }
        if (!user.isVerified) {
            throw userNotVerified;
        }
        await this.userRepository.resetFailedLoginAttempts(user._id.toString());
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
        const user = await this.userRepository.findByEmail(normalizedEmail);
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
            await this.userRepository.update({ _id: user._id }, { $set: { password: hashedPassword } });
            await this.refreshSessionRepository.revokeAllUserSessions(user._id.toString());
            await this.userRepository.resetFailedLoginAttempts(user._id.toString());
        });
    }
    async loginWithGoogle(idToken) {
        const payload = await verifyGoogleToken(idToken);
        if (!payload?.email) {
            throw googleAccountUnavailable;
        }
        const email = payload.email.trim().toLowerCase();
        let user = await this.userRepository.findByEmail(email);
        if (!user) {
            user = await this.userRepository.create({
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
        const session = await this.refreshSessionRepository.findByJti(payload.jti);
        if (!session) {
            throw invalidOrExpiredRefreshToken;
        }
        const oldHash = hashRefreshToken(refreshToken);
        if (session.status === "rotated") {
            if (session.tokenHash === oldHash) {
                await this.refreshSessionRepository.revokeFamily(session.familyId);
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
        const rotatedSession = await this.refreshSessionRepository.rotateSession(session._id.toString(), newSession);
        if (!rotatedSession) {
            const latestSession = await this.refreshSessionRepository.findByJti(payload.jti);
            if (latestSession?.status === "rotated") {
                await this.refreshSessionRepository.revokeFamily(latestSession.familyId);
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
        const session = await this.refreshSessionRepository.findByJti(payload.jti);
        if (!session) {
            return;
        }
        const tokenHash = hashRefreshToken(refreshToken);
        if (session.userId.toString() !== payload.id || session.tokenHash !== tokenHash || session.status !== "active") {
            return;
        }
        await this.refreshSessionRepository.revokeSession(session._id.toString());
    }
};
AuthService = __decorate([
    injectable(),
    __param(0, inject(TOKENS.UserRepository)),
    __param(1, inject(TOKENS.MailProvider)),
    __param(2, inject(TOKENS.RefreshSessionRepository)),
    __metadata("design:paramtypes", [UserRepository, Object, RefreshSessionRepository])
], AuthService);
export { AuthService };
//# sourceMappingURL=auth.service.js.map