import { AbstractRepository } from "../../../lib/db/abstract.repository.js";
import { Post, type IPost } from "../model/post.model.js";
import { injectable } from "tsyringe";

@injectable()
export class PostRepository extends AbstractRepository<IPost> {
  constructor() {
    super(Post);
  }
}
