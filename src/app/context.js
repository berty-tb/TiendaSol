import {NotificacionRepository} from "../Repositories/NotificacionRepository.js";
import {PedidoRepository} from "../repositories/PedidoRepository.js";
import {ProductRepository} from "../Repositories/ProductRepository.js";
import {UserRepository} from "../Repositories/UserRepository.js";
import {PedidoService} from "../services/PedidoService.js";
import {PedidosController} from "../Controller/PedidosController.js";
import {UserController} from "../Controller/UserController.js";
import {UserService} from "../Services/UserService.js";

const DB_NAME = "desarrollo-tienda-sol"

export const buildAppContext = () => {
  const notificationRepository = new NotificacionRepository();
  const pedidoRepository = new PedidoRepository();
  const userRepository = new UserRepository();
  const productRepository = new ProductRepository();
  const pedidoService = new PedidoService(productRepository, userRepository, pedidoRepository);
  const pedidoController = new PedidosController(pedidoService);
  const userService = new UserService(userRepository);
  const userController = new UserController(userService);

  return {
    notificationRepository,
    pedidoRepository,
    userRepository,
    productRepository,
    pedidoService,
    pedidoController,
    userController
  };
};