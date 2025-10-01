import {Pedido} from "../Domain/Pedido.js";
import mongoose from "mongoose";

export class PedidoService {
  constructor(productRepository, userRepository, pedidoRepository, direccionRepository, notificationService, stockService) {
    this.productRepository = productRepository;
    this.userRepository = userRepository;
    this.pedidoRepository = pedidoRepository;
    this.direccionRepository = direccionRepository;
    this.notificationService = notificationService;
    this.stockService = stockService;
  }

  async createPedido(pedidoData) {
    const session = await mongoose.startSession();
    session.startTransaction();

    try {
      await this.userRepository.getById(pedidoData.comprador);
      await this.direccionRepository.findById(pedidoData.direccionEntrega);

      const itemsPedido = await this.stockService.reservarStock(
          pedidoData.items,
          session
      );

      const pedido = new Pedido(
          pedidoData.comprador,
          pedidoData.moneda,
          pedidoData.direccionEntrega,
          itemsPedido
      );
      const pedidoGuardado = await this.pedidoRepository.save(pedido, {session});

      await session.commitTransaction();
      await session.endSession();

      const pedidoPopulated = await this.pedidoRepository.findByIdWithPopulate(pedidoGuardado._id);
      this.notificationService.notificarNuevoPedido(pedidoPopulated)
          .catch(err => console.error("Error notificando vendedores:", err));

      return pedidoGuardado;

    } catch (err) {
      await session.abortTransaction();
      await session.endSession();
      throw err;
    }
  }

  async listPedidos() {
    return await this.pedidoRepository.findAllWithPopulate();
  }
}