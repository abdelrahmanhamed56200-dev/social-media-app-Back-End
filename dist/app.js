import express from "express";
import { router } from "./route.js";
import { globalErrorHandler } from "./lib/error/error.handler.js";
import cookieParser from "cookie-parser";
import cors from "cors";
import swaggerUi from "swagger-ui-express";
import { swaggerSpec } from "./lib/swagger/swagger.config.js";
export function createApp() {
    const app = express();
    app.use(express.json());
    app.use(cookieParser());
    app.use(cors({ origin: "*" }));
    app.use("/api/docs", swaggerUi.serve, swaggerUi.setup(swaggerSpec));
    app.get("/api/docs.json", (_req, res) => {
        res.json(swaggerSpec);
    });
    app.use("/api", router);
    app.use(globalErrorHandler);
    return app;
}
//# sourceMappingURL=app.js.map