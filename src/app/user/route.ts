import { Router } from "express";
import userController from "../user/controller/user.controller.js";
import { authGuard } from "../../lib/auth/authGuard.js";
import { validateRequestBody } from "../../lib/validation/validation.js";
import { updateProfileDto } from "./dto/user-profile-dto.js";
import { updatePrivacyDto } from "./dto/update-privacy.dto.js";

const userRouter = Router();

userRouter.get("/profile", authGuard, userController.getProfile);

userRouter.patch("/profile", authGuard, validateRequestBody(updateProfileDto), userController.updateProfile);

userRouter.patch("/privacy", authGuard, validateRequestBody(updatePrivacyDto), userController.updatePrivacy);

userRouter.get("/search", authGuard, userController.searchUsers);

userRouter.get("/suggestions", authGuard, userController.getSuggestions);
export default userRouter;
