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
import {CarritoRepository} from "../Repositories/CarritoRepository.js";
import {CarritoService} from "../Services/CarritoService.js";
import {CarritoController} from "../Controller/CarritoController.js";
import {CheckoutService} from "../Services/CheckoutService.js";
import {CheckoutController} from "../Controller/CheckoutController.js";

export const buildAppContext = () => {
  const notificationRepository = new NotificacionRepository();
  const pedidoRepository = new PedidoRepository();
  const userRepository = new UserRepository();
  const productRepository = new ProductRepository();
  const direccionRepository = new DireccionRepository();
  const carritoRepository = new CarritoRepository();

  const stockService = new StockService(productRepository);
  const notificationService = new NotificationService(notificationRepository, userRepository, pedidoRepository);
  const pedidoService = new PedidoService(userRepository, pedidoRepository, direccionRepository, notificationService, stockService);
  const userService = new UserService(userRepository);
  const direccionService = new DireccionService(direccionRepository, userRepository);
  const productoService = new ProductoService(productRepository);
  const carritoService = new CarritoService(carritoRepository, pedidoService, productRepository, userRepository, direccionRepository);
  const checkoutService = new CheckoutService(productRepository, pedidoService, userRepository, direccionRepository);

  const pedidoController = new PedidosController(pedidoService);
  const userController = new UserController(userService);
  const direccionController = new DireccionController(direccionService);
  const productoController = new ProductoController(productoService);
  const notificationController = new NotificacionController(notificationService);
  const carritoController = new CarritoController(carritoService);
  const checkoutController = new CheckoutController(checkoutService);

  return {
    pedidoController,
    userController,
    direccionController,
    productoController,
    notificationController,
    carritoController,
    notificationService,
    checkoutController,
    io: null,
  };
};