import {NotificacionRepository} from "../Repositories/NotificacionRepository.js";
import {PedidoRepository} from "../repositories/PedidoRepository.js";
import {ProductRepository} from "../Repositories/ProductRepository.js";
import {UserRepository} from "../Repositories/UserRepository.js";
import {PedidoService} from "../services/PedidoService.js";
import {PedidosController} from "../Controller/PedidosController.js";

const DB_NAME = "desarrollo-tienda-sol"

export const buildAppContext = (DB_CLIENT) => {
  const db = DB_CLIENT.db(DB_NAME)
  const notificationRepository = new NotificacionRepository(db)
  const pedidoRepository = new PedidoRepository(db)
  const userRepository = new UserRepository(db)
  const productRepository = new ProductRepository(db)
  const pedidoService = new PedidoService(productRepository, userRepository, pedidoRepository)
  const pedidoController = new PedidosController(pedidoService)

  return {
    notificationRepository,
    pedidoRepository,
    userRepository,
    productRepository,
    pedidoService,
    pedidoController
  };
};