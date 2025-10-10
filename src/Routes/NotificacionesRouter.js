import {Router} from "express";

export const configureNotificacionesRouter = (notificacionesController) => {
  const router = Router();

  router.patch("/:id", notificacionesController.leerNotificacion.bind(notificacionesController));

  return router;
};