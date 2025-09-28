import {configurePedidosRouter} from "../Routes/PedidosRoutes.js";

export const configureRoutes = (app, {pedidosController}) => {
  app.use("/pedidos", configurePedidosRouter(pedidosController));
  //aca vendrian los otros configure...
};