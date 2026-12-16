import { AbstractRepository } from "../../../lib/db/abstract.repository.js";
import type { IBlockList } from "../interface/block-list.interface.js";
import { BlockList } from "../model/block-list.model.js";

export class BlockListRepository extends AbstractRepository<IBlockList> {
  constructor() {
    super(BlockList);
  }
}
