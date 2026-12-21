import { injectable } from "tsyringe";
import { AbstractRepository } from "../../../lib/db/abstract.repository.js";
import type { IGroup } from "../interface/group.interface.js";
import { Group } from "../model/group.model.js";

@injectable()
export class GroupRepository extends AbstractRepository<IGroup> {
  constructor() {
    super(Group);
  }
}
