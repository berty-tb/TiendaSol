import {Router} from "express";

export const configureDireccionRouter = (direccionController) => {
  const router = Router();

  router.post("/", direccionController.crearDireccion.bind(direccionController));
  router.get("/", direccionController.listarDirecciones.bind(direccionController));

  return router;
};