import {Router} from 'express';

export const configureUserRouter = (userController, pedidoController, notificationController, direccionController) => {
  const router = Router();

  router.post('/register', userController.crearUsuario.bind(userController));
  router.post('/login', userController.loginUsuario.bind(userController));
  router.get('/', userController.listarUsuarios.bind(userController));
  router.get('/:id/pedidos', pedidoController.listarPedidosDeUnUsuario.bind(pedidoController));
  router.get("/:id/notificaciones", notificationController.listarNotificaciones.bind(notificationController));
  router.get('/:id/direcciones', direccionController.listarDireccionesDeUnUsuario.bind(direccionController));
  router.post('/:id/direcciones', direccionController.crearDireccion.bind(direccionController));

  return router;
}