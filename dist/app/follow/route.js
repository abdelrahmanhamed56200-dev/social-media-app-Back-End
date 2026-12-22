import { Router } from "express";
import { authGuard } from "../../lib/auth/authGuard.js";
import { FollowController } from "../follow/controller/follow.controller.js";
import { container } from "tsyringe";
import { TOKENS } from "../../lib/di/tokens.js";
const followController = container.resolve(TOKENS.FollowController);
const followRouter = Router();
followRouter.post("/:userId", authGuard, followController.followUser);
followRouter.delete("/:userId", authGuard, followController.unfollowUser);
followRouter.get("/:userId/followers", authGuard, followController.getFollowers);
followRouter.get("/:userId/following", authGuard, followController.getFollowing);
followRouter.get("/requests", authGuard, followController.getFollowRequests);
followRouter.patch("/requests/:requestId/accept", authGuard, followController.acceptFollowRequest);
followRouter.patch("/requests/:requestId/reject", authGuard, followController.rejectFollowRequest);
export default followRouter;
//# sourceMappingURL=route.js.map