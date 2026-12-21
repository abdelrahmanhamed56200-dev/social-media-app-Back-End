import { Router } from "express";
import { authGuard } from "../../lib/auth/authGuard.js";
import { validateRequestBody } from "../../lib/validation/validation.js";
import { updateProfileDto } from "./dto/user-profile-dto.js";
import { updatePrivacyDto } from "./dto/update-privacy.dto.js";
import { uploadSingleFile } from "../../lib/media/multer.js";
import { TOKENS } from "../../lib/di/tokens.js";
import type { UserController } from "./controller/user.controller.js";
import container from "../../lib/di/container.js";
const userController = container.resolve<UserController>(TOKENS.UserController);
const userRouter = Router();

userRouter.get("/profile", authGuard, userController.getProfile);

userRouter.post("/upload-profile-pic", uploadSingleFile("pp"), userController.uploadProfilePicture);
userRouter.post("/get-presigned-url", userController.generatePresignedUrl);
userRouter.delete("/delete-profile-pic", userController.deleteProfilePicture);

userRouter.patch("/profile", authGuard, validateRequestBody(updateProfileDto), userController.updateProfile);

userRouter.patch("/privacy", authGuard, validateRequestBody(updatePrivacyDto), userController.updatePrivacy);

userRouter.get("/search", authGuard, userController.searchUsers);

userRouter.get("/suggestions", authGuard, userController.getSuggestions);

userRouter.post("/create-friend-request", authGuard, userController.createFriendRequest);
userRouter.post("/accept-friend-request/:requestId", authGuard, userController.acceptRequest);
userRouter.post("/reject-friend-request/:requestId", authGuard, userController.rejectRequest);
userRouter.post("/block-user", authGuard, userController.blockUser);
userRouter.post("/group", authGuard, userController.createGroup);
userRouter.get("/groups", authGuard, userController.getGroups);
userRouter.get("/friends", authGuard, userController.getFriends);
userRouter.get("/messages/private/:friendId", authGuard, userController.getPrivateMessages);
userRouter.get("/messages/group/:groupId", authGuard, userController.getGroupMessages);
export default userRouter;
