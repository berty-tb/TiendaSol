import {Router} from 'express';

export const configureUserRouter = (userController) => {
  const router = Router();

  router.post('/', userController.crearUsuario.bind(userController));
  router.get('/', userController.listarUsuarios.bind(userController));

  return router;
}