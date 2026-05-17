import type { Server } from "socket.io";

export function registerRealtime(io: Server) {
  io.on("connection", (socket) => {
    const userId = socket.handshake.auth?.userId;
    if (userId) socket.join(`user:${userId}`);

    socket.on("chat:join", (chatId: string) => socket.join(`chat:${chatId}`));
    socket.on("chat:typing", ({ chatId, userId: typingUserId }) => {
      socket.to(`chat:${chatId}`).emit("chat:typing", { chatId, userId: typingUserId });
    });
    socket.on("chat:message", (payload) => {
      io.to(`chat:${payload.chatId}`).emit("chat:message", { ...payload, createdAt: new Date().toISOString() });
    });
    socket.on("livestream:join", (streamId: string) => socket.join(`stream:${streamId}`));
    socket.on("livestream:comment", (payload) => {
      io.to(`stream:${payload.streamId}`).emit("livestream:comment", { ...payload, createdAt: new Date().toISOString() });
    });
    socket.on("presence:update", (payload) => io.emit("presence:update", payload));
  });
}
