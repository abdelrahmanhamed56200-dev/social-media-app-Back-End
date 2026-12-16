import { AbstractRepository } from "../../../lib/db/abstract.repository.js";
import type { IFriendList } from "../interface/friend-list.interface.js";
import { FriendList } from "../model/friend-list.model.js";

export class FriendListRepository extends AbstractRepository<IFriendList> {
  constructor() {
    super(FriendList);
  }
}
