import {Router} from "express";

export const configurePedidosRouter = (pedidosController) => {
  const router = Router();

  router.post("/", pedidosController.crearPedido.bind(pedidosController));

  return router;
};
