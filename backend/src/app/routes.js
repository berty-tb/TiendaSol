import {configurePedidosRouter} from "../Routes/PedidosRoutes.js";
import {configureUserRouter} from "../Routes/UserRoutes.js";
import {configureDireccionRouter} from "../Routes/DireccionRoutes.js";
import {configureProductoRouter} from "../Routes/ProductoRoutes.js";
import {configureNotificacionesRouter} from "../Routes/NotificacionesRouter.js";
import {configureCarritoRouter} from "../Routes/CarritoRoutes.js";
import {configureCheckoutRouter} from "../Routes/CheckoutRoutes.js";

export const configureRoutes = (app, {
  pedidoController,
  userController,
  direccionController,
  productoController,
  notificationController,
  carritoController,
  checkoutController,
}) => {
  app.use("/pedidos", configurePedidosRouter(pedidoController));
  app.use("/usuarios", configureUserRouter(userController, pedidoController, notificationController, direccionController));
  app.use("/direcciones", configureDireccionRouter(direccionController)); //TODO: asociar al usuario
  app.use("/productos", configureProductoRouter(productoController));
  app.use("/notificaciones", configureNotificacionesRouter(notificationController)); //TODO: asociar al usuario
  app.use("/carritos", configureCarritoRouter(carritoController));  //TODO: asociar al usuario
  app.use("/checkout", configureCheckoutRouter(checkoutController));
};