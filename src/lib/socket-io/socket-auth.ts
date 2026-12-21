import { Socket, type ExtendedError } from "socket.io";
import jwt from "jsonwebtoken";
import { env } from "../config/env.js";

export const socketAuth = (socket: Socket, next: (err?: ExtendedError | undefined) => void) => {
  try {
    const token = socket.handshake.auth.token;
    if (!token) return next(new Error("unauthorized"));

    const payload = jwt.verify(token, env.jwt.secret);
    socket.data.user = payload;
  } catch (error) {}
  next(new Error("unauthorized"));
};
