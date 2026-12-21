import type { Types } from "mongoose";

export interface CreateGroupDTO {
  name: string;
  users?: (string | Types.ObjectId)[];
}
