import express, {Router} from "express";

const router = express.Router();

export const configureCarritoRouter = (carritoController) => {
  const router = Router();

  router.get("/:idUsuario", carritoController.obtenerCarrito.bind(carritoController));
  router.post("/:idUsuario/agregar", carritoController.agregarProducto.bind(carritoController));
  router.post("/:idUsuario/confirmar", carritoController.confirmarCarrito.bind(carritoController));

  return router;
};