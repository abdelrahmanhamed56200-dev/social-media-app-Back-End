import container from "../../../lib/di/container.js";
import { TOKENS } from "../../../lib/di/tokens.js";
import { AppError } from "../../../lib/error/error.js";
import { userNotExist } from "../errors.js";
import type { UserRepository } from "../repository/user.repository.js";
import type { UserService } from "../service/user.service.js";
const userRepository = container.resolve<UserRepository>(TOKENS.UserRepository);
const userService = container.resolve<UserService>(TOKENS.UserService);

export const UserResolver = async function (parent: any, args: { id: string }) {
  const userId = args.id;
  const user = await userService.getProfile(userId);
  if (!user) throw userNotExist;
  return user;
};
