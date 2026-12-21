import { injectable } from "tsyringe";
import { AbstractRepository } from "../../../lib/db/abstract.repository.js";
import type { IMessage } from "../interface/message.interface.js";
import { Message } from "../model/message.model.js";

@injectable()
export class MessageRepository extends AbstractRepository<IMessage> {
  constructor() {
    super(Message);
  }
}
