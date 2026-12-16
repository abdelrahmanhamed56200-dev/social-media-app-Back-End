import { AbstractRepository } from "../../../lib/db/abstract.repository.js";
import { Comment, type IComment } from "../model/comment.model.js";
import { injectable } from "tsyringe";

@injectable()
export class CommentRepository extends AbstractRepository<IComment> {
  constructor() {
    super(Comment);
  }
}
