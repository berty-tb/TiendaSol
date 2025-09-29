import {configurePedidosRouter} from "../Routes/PedidosRoutes.js";
import {configureUserRouter} from "../Routes/UserRoutes.js";
import {configureDireccionRouter} from "../Routes/DireccionRoutes.js";

export const configureRoutes = (app, {pedidoController, userController, direccionController}) => {
  app.use("/pedidos", configurePedidosRouter(pedidoController));
  app.use("/usuarios", configureUserRouter(userController))
  app.use("/direcciones", configureDireccionRouter(direccionController))
};