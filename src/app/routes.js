import {configurePedidosRouter} from "../Routes/PedidosRoutes.js";
import {configureUserRouter} from "../Routes/UserRoutes.js";

export const configureRoutes = (app, {pedidoController, userController}) => {
  app.use("/pedidos", configurePedidosRouter(pedidoController));
  app.use("/usuarios", configureUserRouter(userController))
};