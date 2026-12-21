import { model, Schema } from "mongoose";
import { OnModel, type IMessage } from "../interface/message.interface.js";

const schema = new Schema<IMessage>(
  {
    text: { type: String, required: true },
    from: { type: Schema.Types.ObjectId, ref: "User", required: true },
    to: { type: Schema.Types.ObjectId, refPath: "OnModel", required: true },
    onModel: { type: String, enum: OnModel, required: true },
  },
  { timestamps: true },
);

export const Message = model<IMessage>("Message", schema);
