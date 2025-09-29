import {Router} from 'express';

export const configureUserRouter = (userController) => {
  const router = Router();

  router.post('/', userController.createUser.bind(userController));
}