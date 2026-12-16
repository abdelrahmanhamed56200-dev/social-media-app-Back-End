import { Router } from "express";
import userController from "../user/controller/user.controller.js";
import { authGuard } from "../../lib/auth/authGuard.js";
import { validateRequestBody } from "../../lib/validation/validation.js";
import { updateProfileDto } from "./dto/user-profile-dto.js";
import { updatePrivacyDto } from "./dto/update-privacy.dto.js";
import { uploadSingleFile } from "../../lib/media/multer.js";
const userRouter = Router();
userRouter.get("/profile", authGuard, userController.getProfile);
userRouter.post("/upload-profile-pic", uploadSingleFile("pp"), userController.uploadProfilePicture);
userRouter.post("/get-presigned-url", userController.generatePresignedUrl);
userRouter.delete("/delete-profile-pic", userController.deleteProfilePicture);
userRouter.patch("/profile", authGuard, validateRequestBody(updateProfileDto), userController.updateProfile);
userRouter.patch("/privacy", authGuard, validateRequestBody(updatePrivacyDto), userController.updatePrivacy);
userRouter.get("/search", authGuard, userController.searchUsers);
userRouter.get("/suggestions", authGuard, userController.getSuggestions);
export default userRouter;
//# sourceMappingURL=route.js.map