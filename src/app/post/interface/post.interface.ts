import type { Types } from "mongoose";
import type { IUser } from "../../user/interface/user.interface.js";

export interface IPost {
  content: string;
  userId: Types.ObjectId;
  user?: IUser;
  commentsCount: number;
  reactionsCount: number;
  allowsComments: boolean;
  isDeleted: boolean;
  createdAt?: Date;
  updatedAt?: Date;
}
