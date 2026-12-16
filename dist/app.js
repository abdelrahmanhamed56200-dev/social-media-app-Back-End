import "reflect-metadata";
import express from "express";
import { router } from "./route.js";
import { globalErrorHandler } from "./lib/error/error.handler.js";
import cookieParser from "cookie-parser";
export function createApp() {
    const app = express();
    app.use(express.json());
    app.use(cookieParser());
    app.use("/api", router);
    app.use(globalErrorHandler);
    return app;
}
//# sourceMappingURL=app.js.map