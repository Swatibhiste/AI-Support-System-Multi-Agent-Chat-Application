import { Hono } from "hono";
import chatRoutes from "./routes/chat.routes";
import { cors } from "hono/cors";

export const app = new Hono();
app.use("*", cors());

app.get("/api/health", (c) => c.text("Backend is running"));

app.route("/api/chat", chatRoutes);

