import "reflect-metadata";
import { createApp } from "./app.js";
import http from "node:http";
import mongoose from "mongoose";
import { env } from "./lib/config/env.js";
import { connectDB } from "./lib/db/connection.js";
import { Server } from "socket.io";
import { initSocket } from "./lib/socket-io/socket.js";
const app = createApp();
const server = http.createServer(app);
async function bootstrap() {
    try {
        await connectDB();
        initSocket(server);
        server.listen(env.port, () => {
            console.log(`Server is running on port ${env.port}`);
        });
    }
    catch (error) {
        console.error("Failed to start server:", error);
        process.exit(1);
    }
}
async function shutdown() {
    server.close(async () => {
        await mongoose.disconnect();
        process.exit(0);
    });
}
process.on("SIGINT", shutdown);
process.on("SIGTERM", shutdown);
void bootstrap();
//# sourceMappingURL=server.js.map