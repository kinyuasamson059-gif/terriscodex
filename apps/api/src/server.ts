import http from "node:http";
import { Server } from "socket.io";
import { createApp } from "./app.js";
import { env } from "./env.js";
import { registerRealtime } from "./realtime/socket.js";

const app = createApp();
const server = http.createServer(app);
const io = new Server(server, {
  cors: { origin: env.CORS_ORIGIN, credentials: true }
});

app.set("io", io);
registerRealtime(io);

server.listen(env.PORT, () => {
  console.log(`GlowCart API listening on http://localhost:${env.PORT}`);
});
