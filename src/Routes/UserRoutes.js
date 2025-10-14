import {Router} from 'express';

export const configureUserRouter = (userController, pedidoController, notificationController) => {
  const router = Router();

  router.post('/register', userController.crearUsuario.bind(userController));
  router.post('/login', userController.loginUsuario.bind(userController));
  router.get('/', userController.listarUsuarios.bind(userController));
  router.get('/:id/pedidos', pedidoController.listarPedidosDeUnUsuario.bind(pedidoController));
  router.get("/:id/notificaciones", notificationController.listarNotificaciones.bind(notificationController));

  return router;
}