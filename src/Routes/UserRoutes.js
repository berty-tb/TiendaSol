import {Router} from 'express';

export const configureUserRouter = (userController) => {
  const router = Router();

  router.post('/register', userController.crearUsuario.bind(userController));
  router.post('/login', userController.loginUsuario.bind(userController));
  router.get('/', userController.listarUsuarios.bind(userController));

  return router;
}