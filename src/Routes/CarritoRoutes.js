import express, {Router} from "express";

const router = express.Router();

export const configureCarritoRouter = (carritoController) => {
  const router = Router();

  router.get("/:idUsuario", carritoController.obtenerCarrito.bind(carritoController));
  router.post("/:idUsuario/agregacion", carritoController.agregarProducto.bind(carritoController));
  router.post("/:idUsuario/confirmacion", carritoController.confirmarCarrito.bind(carritoController));

  return router;
};