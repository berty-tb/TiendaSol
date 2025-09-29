import {NotificacionRepository} from "../Repositories/NotificacionRepository.js";
import {PedidoRepository} from "../repositories/PedidoRepository.js";
import {ProductRepository} from "../Repositories/ProductRepository.js";
import {UserRepository} from "../Repositories/UserRepository.js";
import {PedidoService} from "../services/PedidoService.js";
import {PedidosController} from "../Controller/PedidosController.js";
import {UserController} from "../Controller/UserController.js";
import {UserService} from "../Services/UserService.js";
import {DireccionRepository} from "../Repositories/direccionRepository.js";
import {DireccionService} from "../Services/DireccionService.js";
import {DireccionController} from "../Controller/DireccionController.js";

const DB_NAME = "desarrollo-tienda-sol"

export const buildAppContext = () => {
  const notificationRepository = new NotificacionRepository();
  const pedidoRepository = new PedidoRepository();
  const userRepository = new UserRepository();
  const productRepository = new ProductRepository();
  const direccionRepository = new DireccionRepository();

  const pedidoService = new PedidoService(productRepository, userRepository, pedidoRepository);
  const userService = new UserService(userRepository);
  const direccionService = new DireccionService(direccionRepository, userRepository);

  const pedidoController = new PedidosController(pedidoService);
  const userController = new UserController(userService);
  const direccionController = new DireccionController(direccionService);

  return {
    notificationRepository,
    pedidoRepository,
    userRepository,
    productRepository,
    direccionRepository,

    pedidoController,
    userController,
    direccionController,

    pedidoService,
    userService,
    direccionService,
  };
};