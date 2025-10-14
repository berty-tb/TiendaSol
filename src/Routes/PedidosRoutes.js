import {Router} from "express";

export const configurePedidosRouter = (pedidosController) => {
  const router = Router();

  router.post("/", pedidosController.crearPedido.bind(pedidosController));
  router.get("/", pedidosController.listarPedidos.bind(pedidosController));
  router.patch("/:id/cancelacion", pedidosController.cancelarPedido.bind(pedidosController));
  router.patch('/:id/confirmacion', pedidosController.confirmarPedido.bind(pedidosController));
  router.patch('/:id/envio', pedidosController.marcarComoEnviado.bind(pedidosController));
  router.patch('/:id/items/:itemId/modificacionCantidad', pedidosController.modificarCantidadItem.bind(pedidosController));

  return router;
};