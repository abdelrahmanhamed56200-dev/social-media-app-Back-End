import { AbstractRepository } from "../../../lib/db/abstract.repository.js";
import type { IUser } from "../interface/user.interface.js";
export declare class UserRepository extends AbstractRepository<IUser> {
    constructor();
    findByEmail(email: string): Promise<any>;
    findProfileById(userId: string): Promise<(import("mongoose").Document<unknown, {}, IUser, {}, import("mongoose").DefaultSchemaOptions> & IUser & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    } & {
        id: string;
    }) | null>;
    findUserForLogin(email: string): Promise<(import("mongoose").Document<unknown, {}, IUser, {}, import("mongoose").DefaultSchemaOptions> & IUser & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    } & {
        id: string;
    }) | null>;
    updateProfile(userId: string, data: Partial<Pick<IUser, "userName" | "phoneNumber" | "gender">>): Promise<any>;
    incrementFailedLoginAttempts(userId: string): Promise<(import("mongoose").Document<unknown, {}, IUser, {}, import("mongoose").DefaultSchemaOptions> & IUser & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    } & {
        id: string;
    }) | null>;
    resetFailedLoginAttempts(userId: string): Promise<(import("mongoose").Document<unknown, {}, IUser, {}, import("mongoose").DefaultSchemaOptions> & IUser & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    } & {
        id: string;
    }) | null>;
    updatePrivacy(userId: string, isPrivate: boolean): Promise<any>;
    searchUsers(search: string, currentUserId: string, page?: number, limit?: number): Promise<(IUser & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    })[]>;
    getSuggestions(excludedIds: string[], limit?: number): Promise<(IUser & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    })[]>;
}
declare const _default: UserRepository;
export default _default;
//# sourceMappingURL=user.repository.d.ts.map