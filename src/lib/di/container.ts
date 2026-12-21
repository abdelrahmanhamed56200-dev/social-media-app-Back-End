import { container } from "tsyringe";
import { UserService } from "../../app/user/service/user.service.js";
import { UserController } from "../../app/user/controller/user.controller.js";
import { UserRepository } from "../../app/user/repository/user.repository.js";
import { AuthService } from "../../app/auth/service/auth.service.js";
import { FollowService } from "../../app/follow/service/follow.service.js";
import { PostService } from "../../app/post/service/post.service.js";
import { CommentService } from "../../app/comment/service/comment.service.js";
import { AuthController } from "../../app/auth/controller/auth.controller.js";
import { FollowController } from "../../app/follow/controller/follow.controller.js";
import { PostController } from "../../app/post/controller/post.controller.js";
import { CommentController } from "../../app/comment/controller/comment.controller.js";
import { FollowRepository } from "../../app/follow/repository/follow.repository.js";
import { FollowRequestRepository } from "../../app/follow/repository/follow-request.repository.js";
import { PostRepository } from "../../app/post/repository/post.repository.js";
import { CommentRepository } from "../../app/comment/repository/comment.repository.js";
import { RefreshSessionRepository } from "../../app/auth/repository/refresh-session.repository.js";
import { TOKENS } from "./tokens.js";
import { cacheProvider } from "../cache/init.js";
import { S3CloudProvider } from "../../pkg/cloud/s3.cloud.js";
import { NodemailerProvider } from "../../pkg/notification/nodemailer.js";
import { MailjetProvider } from "../../pkg/notification/mailjet.js";
import { FirebaseProvider } from "../../pkg/notification/firebase.js";
import { mailProvider } from "../email/init.js";
import { FriendRequestRepository } from "../../app/user/repository/friend-request-repository.js";
import { FriendListRepository } from "../../app/user/repository/friend-list-repository.js";
import { BlockListRepository } from "../../app/user/repository/block-list-repository.js";
import { GroupRepository } from "../../app/user/repository/group.repository.js";
import { MessageRepository } from "../../app/user/repository/message.repository.js";

//Services
container.registerSingleton<UserService>(TOKENS.UserService, UserService);
container.registerSingleton<AuthService>(TOKENS.AuthService, AuthService);
container.registerSingleton<FollowService>(TOKENS.FollowService, FollowService);
container.registerSingleton<PostService>(TOKENS.PostService, PostService);
container.registerSingleton<CommentService>(TOKENS.CommentService, CommentService);

// Controllers
container.registerSingleton<UserController>(TOKENS.UserController, UserController);
container.registerSingleton<AuthController>(TOKENS.AuthController, AuthController);
container.registerSingleton<FollowController>(TOKENS.FollowController, FollowController);
container.registerSingleton<PostController>(TOKENS.PostController, PostController);
container.registerSingleton<CommentController>(TOKENS.CommentController, CommentController);

//Repositories
container.registerSingleton<UserRepository>(TOKENS.UserRepository, UserRepository);
container.registerSingleton<RefreshSessionRepository>(TOKENS.RefreshSessionRepository, RefreshSessionRepository);
container.registerSingleton<FollowRepository>(TOKENS.FollowRepository, FollowRepository);
container.registerSingleton<FollowRequestRepository>(TOKENS.FollowRequestRepository, FollowRequestRepository);
container.registerSingleton<PostRepository>(TOKENS.PostRepository, PostRepository);
container.registerSingleton<CommentRepository>(TOKENS.CommentRepository, CommentRepository);
container.registerSingleton<FriendRequestRepository>(TOKENS.FriendRequestRepository, FriendRequestRepository);
container.registerSingleton<FriendListRepository>(TOKENS.FriendListRepository, FriendListRepository);
container.registerSingleton<BlockListRepository>(TOKENS.BlockListRepository, BlockListRepository);
container.registerSingleton<GroupRepository>(TOKENS.GroupRepository, GroupRepository);
container.registerSingleton<MessageRepository>(TOKENS.MessageRepository, MessageRepository);

//Utils
container.registerInstance(TOKENS.CacheProvider, cacheProvider);
container.registerSingleton(TOKENS.NodeMailProvider, NodemailerProvider);
container.registerSingleton(TOKENS.MailjetProvider, MailjetProvider);
container.registerInstance(TOKENS.MailProvider, mailProvider);
container.registerSingleton(TOKENS.FirebaseProvider, FirebaseProvider);
container.registerSingleton(TOKENS.S3CloudProvider, S3CloudProvider);
export default container;
