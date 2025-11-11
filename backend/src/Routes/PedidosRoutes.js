import {Router} from "express";
import {authenticate} from "../Middlewares/AuthMiddleware.js";

export const configurePedidosRouter = (pedidosController) => {
  const router = Router();

  router.post("/", pedidosController.crearPedido.bind(pedidosController));
  router.get("/", authenticate(), pedidosController.getPedidosUsuario.bind(pedidosController));
  router.patch("/:id/cancelacion", pedidosController.cancelarPedido.bind(pedidosController));
  router.patch('/:id/confirmacion', pedidosController.confirmarPedido.bind(pedidosController));
  router.patch('/:id/envio', pedidosController.marcarComoEnviado.bind(pedidosController));
  //TODO: juntar cambio de estado en un solo patch
  router.patch('/:id/items/:itemId/modificacionCantidad', pedidosController.modificarCantidadItem.bind(pedidosController));
  //TODO: no poner la ultima parte, con el :itemId alcanza y saber qué hacer segun el body
  return router;
};