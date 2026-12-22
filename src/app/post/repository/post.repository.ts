import { AbstractRepository } from "../../../lib/db/abstract.repository.js";
import { Post } from "../model/post.model.js";
import type { IPost } from "../interface/post.interface.js";

import { injectable } from "tsyringe";

@injectable()
export class PostRepository extends AbstractRepository<IPost> {
  constructor() {
    super(Post);
  }
}
