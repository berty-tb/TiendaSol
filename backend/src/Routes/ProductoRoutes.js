import {Router} from 'express';

export const configureProductoRouter = (productoController) => {
  const router = Router();

  router.post('/', productoController.crearProducto.bind(productoController));
  router.get('/sugerencias', productoController.sugerencias.bind(productoController));
  router.get('/:id', productoController.obtenerProductoPorId.bind(productoController));
  router.get('/', productoController.listarProductosPorVendedor.bind(productoController));

  return router;
}