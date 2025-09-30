import {Router} from "express";

export const configurePedidosRouter = (pedidosController) => {
  const router = Router();

  router.post("/", pedidosController.crearPedido.bind(pedidosController));
  router.get("/", pedidosController.listarPedidos.bind(pedidosController));

  return router;
};