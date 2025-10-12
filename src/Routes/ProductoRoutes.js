import {Router} from 'express';

export const configureProductoRouter = (productoController) => {
  const router = Router();

  router.post('/', productoController.crearProducto.bind(productoController));
  router.get('/', productoController.listarProductos.bind(productoController));
  router.get('/vendedor/:vendedorId', productoController.listarProductosPorVendedor.bind(productoController)); 

  return router;
}