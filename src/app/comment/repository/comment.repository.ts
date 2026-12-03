import { AbstractRepository } from "../../../lib/db/abstract.repository.js";
import { Comment, type IComment } from "../model/comment.model.js";

class CommentRepository extends AbstractRepository<IComment> {
  constructor() {
    super(Comment);
  }
}

export default new CommentRepository();
