import {configurePedidosRouter} from "../Routes/PedidosRoutes.js";
import {configureUserRouter} from "../Routes/UserRoutes.js";
import {configureDireccionRouter} from "../Routes/DireccionRoutes.js";
import {configureProductoRouter} from "../Routes/ProductoRoutes.js";

export const configureRoutes = (app, {pedidoController, userController, direccionController, productoController}) => {
  app.use("/pedidos", configurePedidosRouter(pedidoController));
  app.use("/usuarios", configureUserRouter(userController, pedidoController));
  app.use("/direcciones", configureDireccionRouter(direccionController));
  app.use("/productos", configureProductoRouter(productoController));
};