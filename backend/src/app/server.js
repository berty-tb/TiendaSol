import http from "http";
import {Server} from "socket.io";
import {configureRoutes} from "./routes.js";

export const startServer = (app, port, appContext) => {

  app.get("/healthCheck", (req, res) => res.status(200).send("OK"));

  const server = http.createServer(app);
  const io = new Server(server, {
    cors: {
      origin: "http://localhost:3000",
      methods: ["GET", "POST"],
      credentials: true
    },
  });


  io.on("connection", (socket) => {
    console.log("🟢 Cliente conectado:", socket.id);

    socket.on("registrar_usuario", (userId) => {
      console.log(`📌 Usuario ${userId} asociado al socket ${socket.id}`);
      socket.join(userId);
    });

    socket.on("disconnect", () => {
      console.log("🔴 Cliente desconectado:", socket.id);
    });
  });

  appContext.io = io;
  appContext.notificationService.setSocket(io);

  configureRoutes(app, appContext);

  server.listen(port, () => {
    console.log(`Servidor corriendo en puerto ${port}`);
  });
};

