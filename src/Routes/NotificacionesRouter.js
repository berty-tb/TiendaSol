import {Router} from "express";

export const configureNotificacionesRouter = (notificationController) => {
  const router = Router();

  router.patch("/:id/leer", notificationController.leerNotificacion.bind(notificationController));

  return router;
};