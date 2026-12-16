import { AbstractRepository } from "../../../lib/db/abstract.repository.js";
import { Post } from "../model/post.model.js";
class PostRepository extends AbstractRepository {
    constructor() {
        super(Post);
    }
}
export default new PostRepository();
//# sourceMappingURL=post.repository.js.map