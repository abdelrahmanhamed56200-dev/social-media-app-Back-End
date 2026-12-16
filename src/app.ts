import express from "express";
import { router } from "./route.js";
import { globalErrorHandler } from "./lib/error/error.handler.js";
import cookieParser from "cookie-parser";
import cors from "cors";

export function createApp() {
  const app = express();

  app.use(express.json());
  app.use(cookieParser());
  app.use(cors({ origin: `*` }));
  app.use("/api", router);
  app.use(globalErrorHandler);

  return app;
}
