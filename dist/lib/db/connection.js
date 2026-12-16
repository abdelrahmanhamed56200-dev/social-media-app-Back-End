import mongoose from "mongoose";
import { env } from "../config/env.js";
export async function connectDB() {
    await mongoose.connect(env.db.url);
    console.log("MongoDB connected successfully");
}
//# sourceMappingURL=connection.js.map