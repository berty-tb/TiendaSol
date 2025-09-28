import {configurePedidosRouter} from "../Routes/PedidosRoutes.js";

export const configureRoutes = (app, {pedidoController}) => {
  app.use("/pedidos", configurePedidosRouter(pedidoController));
  //aca vendrian los otros configure...
};