import jwt from "jsonwebtoken";
import { Server as HttpServer } from "node:http";
import { Server } from "socket.io";
import { socketAuth } from "./socket-auth.js";

export function initSocket(httpServer: HttpServer) {
  const io = new Server(httpServer, {
    cors: { origin: "*" },
  });

  io.use(socketAuth);

  io.on("connection", (socket) => {
    console.log("a user connected");
    socket.on("disconnect", () => {
      console.log("user disconnected");
    });
  });
}
