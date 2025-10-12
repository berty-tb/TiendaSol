import {Router} from 'express';

export const configureUserRouter = (userController, pedidoController) => {
  const router = Router();

  router.post('/register', userController.crearUsuario.bind(userController));
  router.post('/login', userController.loginUsuario.bind(userController));
  router.get('/', userController.listarUsuarios.bind(userController));
  router.get('/:id/pedidos', pedidoController.listarPedidosDeUnUsuario.bind(pedidoController));

  return router;
}