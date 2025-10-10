import {configurePedidosRouter} from "../Routes/PedidosRoutes.js";
import {configureUserRouter} from "../Routes/UserRoutes.js";
import {configureDireccionRouter} from "../Routes/DireccionRoutes.js";
import {configureProductoRouter} from "../Routes/ProductoRoutes.js";
import {configureNotificacionesRouter} from "../Routes/NotificacionesRouter.js";

export const configureRoutes = (app, {
  pedidoController,
  userController,
  direccionController,
  productoController,
  notificationController
}) => {
  app.use("/pedidos", configurePedidosRouter(pedidoController));
  app.use("/usuarios", configureUserRouter(userController, pedidoController, notificationController));
  app.use("/direcciones", configureDireccionRouter(direccionController));
  app.use("/productos", configureProductoRouter(productoController));
  app.use("/notificaciones", configureNotificacionesRouter(notificationController));
};