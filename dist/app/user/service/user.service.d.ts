import type { Gender } from "../../../lib/enum/enum.js";
declare class UserService {
    private readonly cloudProvider;
    private readonly userRepository;
    getProfile(userId: string): Promise<import("mongoose").Document<unknown, {}, import("../interface/user.interface.js").IUser, {}, import("mongoose").DefaultSchemaOptions> & import("../interface/user.interface.js").IUser & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    } & {
        id: string;
    }>;
    updateProfile(userId: string, data: {
        userName?: string;
        phoneNumber?: string;
        gender?: Gender;
    }): Promise<any>;
    updatePrivacy(userId: string, isPrivate: boolean): Promise<{
        isPrivate: any;
    }>;
    searchUsers(search: string, currentUserId: string, page?: number, limit?: number): Promise<(import("../interface/user.interface.js").IUser & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    })[]>;
    getSuggestions(currentUserId: string, limit?: number): Promise<(import("../interface/user.interface.js").IUser & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    })[]>;
    uploadProfilePicture: (file: Express.Multer.File, userId: string) => Promise<void>;
    generatePresignedUrl: (file: Partial<Express.Multer.File>, userId: string) => Promise<string>;
    deleteProfilePicture: (userId: string) => Promise<void>;
}
declare const _default: UserService;
export default _default;
//# sourceMappingURL=user.service.d.ts.map