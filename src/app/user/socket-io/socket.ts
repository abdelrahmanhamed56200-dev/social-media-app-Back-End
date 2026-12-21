import type { Server, Socket } from "socket.io";
import { TOKENS } from "../../../lib/di/tokens.js";
import type { UserService } from "../service/user.service.js";
import container from "../../../lib/di/container.js";
import { OnModel } from "../interface/message.interface.js";

interface PrivateMessage {
  text: string;
  to: string;
}

interface GroupMessage {
  text: string;
  groupId: string;
}

const userService = container.resolve<UserService>(TOKENS.UserService);

export async function registerChat(socket: Socket, io: Server) {
  let me = { id: socket.data.user.sub, name: socket.data.user.name };
  const groups = await userService.getGroups(me.id);
  groups.forEach((group: any) => socket.join(`group:${group._id}`));
  socket.on("private:send", async (data: PrivateMessage) => {
    const msg = await userService.saveMessage(me.id, { text: data.text, to: data.to, onModel: OnModel.User });
    io.to(`user:${data.to}`).to(`user:${me.id}`).emit("private:message", msg);
  });
  socket.on("group:send", async (data: GroupMessage) => {
    const msg = await userService.saveMessage(me.id, { text: data.text, to: data.groupId, onModel: OnModel.Group });
    io.to(`group:${data.groupId}`).emit("group:message", msg);
  });
  socket.on("typing", (data: { to?: string; groupId?: string }) => {
    if (data.to) io.to(`user:${data.to}`).emit("typing", { from: { _id: me.id, userName: me.name } });
    if (data.groupId) {
      io.to(`group:${data.groupId}`).emit("typing", { from: { _id: me.id, userName: me.name }, groupId: data.groupId });
    }
  });
}
