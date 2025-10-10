import {Router} from "express";

export const configurePedidosRouter = (pedidosController) => {
  const router = Router();

  router.post("/", pedidosController.crearPedido.bind(pedidosController));
  router.get("/", pedidosController.listarPedidos.bind(pedidosController));
  router.patch("/:id/cancelar", pedidosController.cancelarPedido.bind(pedidosController));
  router.patch('/:id/enviado', pedidosController.marcarComoEnviado.bind(pedidosController));
  router.patch('/:id/items/:itemId/modificarCantidad', pedidosController.modificarCantidadItem.bind(pedidosController));
  router.patch('/:id/confirmar', pedidosController.confirmarPedido.bind(pedidosController));

  return router;
};