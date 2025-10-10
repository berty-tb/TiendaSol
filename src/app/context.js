import {PedidoRepository} from "../Repositories/PedidoRepository.js";
import {ProductRepository} from "../Repositories/ProductRepository.js";
import {UserRepository} from "../Repositories/UserRepository.js";
import {PedidoService} from "../Services/PedidoService.js";
import {PedidosController} from "../Controller/PedidosController.js";
import {UserController} from "../Controller/UserController.js";
import {UserService} from "../Services/UserService.js";
import {DireccionRepository} from "../Repositories/direccionRepository.js";
import {DireccionService} from "../Services/DireccionService.js";
import {DireccionController} from "../Controller/DireccionController.js";
import {ProductoController} from "../Controller/ProductoController.js";
import {ProductoService} from "../Services/ProductoService.js";
import {NotificationService} from "../Services/NotificationService.js";
import {NotificacionRepository} from "../Repositories/NotificacionRepository.js";
import {StockService} from "../Services/StockService.js";
import {NotificacionController} from "../Controller/NotificacionesController.js";

export const buildAppContext = () => {
  const notificationRepository = new NotificacionRepository();
  const pedidoRepository = new PedidoRepository();
  const userRepository = new UserRepository();
  const productRepository = new ProductRepository();
  const direccionRepository = new DireccionRepository();

  const stockService = new StockService(productRepository);
  const notificationService = new NotificationService(notificationRepository, userRepository);
  const pedidoService = new PedidoService(productRepository, userRepository, pedidoRepository, direccionRepository, notificationService, stockService);
  const userService = new UserService(userRepository);
  const direccionService = new DireccionService(direccionRepository, userRepository);
  const productoService = new ProductoService(productRepository);

  const pedidoController = new PedidosController(pedidoService);
  const userController = new UserController(userService);
  const direccionController = new DireccionController(direccionService);
  const productoController = new ProductoController(productoService);
  const notificationController = new NotificacionController(notificationService);

  return {
    pedidoController,
    userController,
    direccionController,
    productoController,
    notificationController
  };
};