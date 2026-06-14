import { createServer } from "http";
import { Server } from "socket.io";
import { app } from "./app";
import { config } from "./config";

const httpServer = createServer(app);
const io = new Server(httpServer, {
  cors: {
    origin: true,
  },
});

io.on("connection", (socket) => {
  console.log(`Socket connected: ${socket.id}`);

  socket.on("disconnect", () => {
    console.log(`Socket disconnected: ${socket.id}`);
  });
});

httpServer.listen(config.appPort, () => {
  console.log(`Server listening on ${config.appUrl}`);
});
