import type { Gender, Provider } from "../../../lib/enum/enum.js";
export interface IUser {
    userName: string;
    email: string;
    password?: string;
    phoneNumber?: string;
    provider: Provider;
    gender?: Gender;
    isVerified: boolean;
    isDeleted: boolean;
    twoStepVerification: boolean;
    isPermanentlyLocked: boolean;
    failedLoginAttempts: number;
    isPrivate?: boolean;
    profilePicturePath?: string;
    coverPicture?: string;
    bio?: string;
}
//# sourceMappingURL=user.interface.d.ts.map