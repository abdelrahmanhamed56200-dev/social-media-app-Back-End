import { AbstractRepository } from "../../../lib/db/abstract.repository.js";
import { Comment } from "../model/comment.model.js";
class CommentRepository extends AbstractRepository {
    constructor() {
        super(Comment);
    }
}
export default new CommentRepository();
//# sourceMappingURL=comment.repository.js.map