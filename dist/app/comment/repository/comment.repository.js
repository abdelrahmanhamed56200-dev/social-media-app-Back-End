var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
import { AbstractRepository } from "../../../lib/db/abstract.repository.js";
import { Comment } from "../model/comment.model.js";
import { injectable } from "tsyringe";
let CommentRepository = class CommentRepository extends AbstractRepository {
    constructor() {
        super(Comment);
    }
};
CommentRepository = __decorate([
    injectable(),
    __metadata("design:paramtypes", [])
], CommentRepository);
export { CommentRepository };
//# sourceMappingURL=comment.repository.js.map