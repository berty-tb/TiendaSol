import {Router} from "express";

export const configureNotificacionesRouter = (notificationController) => {
  const router = Router();

  router.patch("/:id/lectura", notificationController.leerNotificacion.bind(notificationController));
  //TODO asosiar directamente al usario usando el body

  return router;
};