import {Router} from "express";
import {authenticate} from "../Middlewares/AuthMiddleware.js";

export const configureDireccionRouter = (direccionController) => {
  const router = Router();

  router.post("/", authenticate(), direccionController.crearDireccion.bind(direccionController));
  router.get("/", direccionController.listarDirecciones.bind(direccionController));

  return router;
};