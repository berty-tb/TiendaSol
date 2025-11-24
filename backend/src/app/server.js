import http from "http";
import {Server} from "socket.io";
import {configureRoutes} from "./routes.js";

export const startServer = (app, port, appContext) => {

  app.get("/healthCheck", (req, res) => res.status(200).send("OK"));

  const server = http.createServer(app);

  const rawOrigins = process.env.FRONTEND_ORIGIN || 'http://localhost:3000';
  const allowedOrigins = rawOrigins.split(',').map(s => s.trim());

  const io = new Server(server, {
    cors: {
      origin: allowedOrigins,
      methods: ["GET", "POST"],
      credentials: true
    },
  });


  io.on("connection", (socket) => {
    socket.on("registrar_usuario", (userId) => {
      socket.join(userId);
    });

    socket.on("disconnect", () => {
    });
  });

  appContext.io = io;
  appContext.notificationService.setSocket(io);

  configureRoutes(app, appContext);

  server.listen(port, () => {
    console.log(`Servidor corriendo en puerto ${port}`);
  });
};