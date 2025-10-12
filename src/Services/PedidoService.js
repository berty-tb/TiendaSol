import {Pedido} from "../Domain/Pedido.js";
import mongoose from "mongoose";
import {EstadosPedido} from "../Domain/EstadoPedido.js";
import {PedidoCanceladoError, PedidoEntregadoError} from "../Excepciones/PedidoExceptions.js";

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

  async cancelarPedido(id) {
    const pedido = await this.pedidoRepository.findById(id);
    if (pedido.estado === EstadosPedido.ENVIADO) {
      throw new PedidoEntregadoError(id);
    }
    if (pedido.estado === EstadosPedido.CANCELADO) {
      throw new PedidoCanceladoError(id);
    }

    const pedidoGuardado = await this.pedidoRepository.update(id, {estado: EstadosPedido.CANCELADO});

    await this.stockService.liberarStock(pedido.items);

    return pedidoGuardado;
  }

  async listarPedidosDeUnUsuario(userId) {
    // TODO: hacerle el populate a esto para que se muestren correctamente con el titulo del producto y la direccion
    return await this.pedidoRepository.findByUser(userId);
  }

  async marcarComoEnviado(id) {
    const pedido = await this.pedidoRepository.findById(id);
    if (pedido.estado === EstadosPedido.CANCELADO) {
      throw new PedidoCanceladoError(id);
    }
    const pedidoGuardado = await this.pedidoRepository.update(id, {estado: EstadosPedido.ENVIADO});
    return pedidoGuardado;
  }

  async modificarCantidadItem(pedidoId, productId, nuevaCantidad) {
    if (nuevaCantidad <= 0) {
      throw new Error("La nueva cantidad debe ser mayor a cero.");
    }
    const pedido = await this.pedidoRepository.findById(pedidoId);
    if (pedido.estado === EstadosPedido.CANCELADO) {
      throw new PedidoCanceladoError(pedidoId);
    }
    const item = pedido.items.find(i => i.producto == productId);
    if (!item) {
      throw new Error(`Producto con ID ${productId} no encontrado en el pedido ${pedidoId}.`);
    }
    const diferencia = nuevaCantidad - item.cantidad;
    if (!diferencia) {
      const session = await mongoose.startSession();
      session.startTransaction();
      await this.stockService.actualizarStock(item.producto, diferencia, session);
      // TODO: actualizar el pedido para que se muestre bien
      await session.commitTransaction();
      await session.endSession();
      return pedidoActualizado;
    }
    return pedido
  }
}