import { model, Schema } from "mongoose";
import { Gender, Provider } from "../../../lib/enum/enum.js";
const schema = new Schema({
    userName: {
        type: String,
        required: true,
        trim: true,
        minlength: 2,
        maxlength: 20,
    },
    email: {
        type: String,
        required: true,
        trim: true,
        lowercase: true,
        unique: true,
    },
    phoneNumber: {
        type: String,
        trim: true,
    },
    password: {
        type: String,
        required: function () {
            return this.provider === Provider.LOCAL;
        },
        trim: true,
    },
    provider: {
        type: String,
        enum: Object.values(Provider),
        default: Provider.LOCAL,
        required: true,
    },
    gender: {
        type: String,
        enum: Object.values(Gender),
        default: Gender.MALE,
    },
    isVerified: {
        type: Boolean,
        default: false,
    },
    isDeleted: {
        type: Boolean,
        default: false,
    },
    twoStepVerification: {
        type: Boolean,
        default: false,
    },
    isPermanentlyLocked: {
        type: Boolean,
        default: false,
    },
    failedLoginAttempts: {
        type: Number,
        default: 0,
        min: 0,
    },
    isPrivate: {
        type: Boolean,
        default: false,
    },
    profilePicturePath: {
        type: String,
        trim: true,
    },
    coverPicture: {
        type: String,
        trim: true,
    },
    bio: {
        type: String,
        trim: true,
    },
}, {
    timestamps: true,
});
export const User = model("User", schema);
//# sourceMappingURL=user.model.js.map