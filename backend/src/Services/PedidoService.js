import {Pedido} from "../Domain/Pedido.js";
import mongoose from "mongoose";
import {EstadosPedido} from "../Domain/EstadoPedido.js";
import {
  CantidadMenorIgualACeroError,
  PedidoCanceladoError,
  PedidoConfirmadoError,
  PedidoEntregadoError,
  PedidoInexistente
} from "../Excepciones/PedidoExceptions.js";
import {ProductoInexistenteEnPedido} from "../Excepciones/ProductoExceptions.js";

export class PedidoService {
  constructor(userRepository, pedidoRepository, direccionRepository, notificationService, stockService) {
    this.userRepository = userRepository;
    this.pedidoRepository = pedidoRepository;
    this.direccionRepository = direccionRepository;
    this.notificationService = notificationService;
    this.stockService = stockService;
  }

  async createPedido(pedidoData) {
    const externalSession = pedidoData?.session;
    let session = externalSession;
    let startedHere = false;
    let committed = false;

    try {
      if (!session) {
        session = await mongoose.startSession();
        session.startTransaction();
        startedHere = true;
      }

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

      if (startedHere) {
        await session.commitTransaction();
        committed = true;
        await session.endSession();
      }

      let pedidoPopulado = null;
      try {
        if (externalSession) {
          pedidoPopulado = await this.pedidoRepository.findByIdWithPopulate(pedidoGuardado._id ?? pedidoGuardado.id, {session: externalSession});
        } else {
          pedidoPopulado = await this.pedidoRepository.findByIdWithPopulate(pedidoGuardado._id ?? pedidoGuardado.id);
        }
      } catch (popErr) {
        console.error("No fue posible popular el pedido tras guardarlo:", popErr);
        pedidoPopulado = pedidoGuardado;
      }

      try {
        await this.notificationService.notificar(pedidoPopulado, "Nuevo pedido creado");
      } catch (notifErr) {
        console.error("Notification failed after creating pedido:", notifErr);
      }

      return pedidoPopulado;

    } catch (err) {
      if (startedHere && !committed) {
        try {
          await session.abortTransaction();
        } catch (abortErr) {
          console.error("Failed to abort transaction:", abortErr);
        }
      }

      if (startedHere) {
        try {
          await session.endSession();
        } catch (endErr) {
        }
      }

      throw err;
    }
  }

  async confirmPedido(id) {
    const pedido = await this.pedidoRepository.findById(id);
    const estado = pedido.estado;

    validarEstadoPedido(id, estado);
    if (estado === EstadosPedido.CONFIRMADO) {
      throw new PedidoConfirmadoError(id);
    }

    return await this.cambiarEstadoYNotificar(id, EstadosPedido.CONFIRMADO, "Pedido confirmado por el vendedor")
  }

  async cancelarPedido(id, motivo) {
    const pedido = await this.pedidoRepository.findById(id);
    validarEstadoPedido(pedido.estado, id);

    const pedidoGuardado = await this.pedidoRepository.update(id, {estado: EstadosPedido.CANCELADO}, {new: true});

    await this.notificationService.notificar(pedidoGuardado, motivo || "Pedido cancelado")

    await this.stockService.liberarStock(pedido.items);

    return pedidoGuardado;
  }

  async listarPedidosDeUnUsuario(userId) {
    return await this.pedidoRepository.findByUser(userId);
  }

  async marcarComoEnviado(id) {
    const pedido = await this.pedidoRepository.findById(id);
    validarEstadoPedido(pedido.estado, id);

    return await this.cambiarEstadoYNotificar(id, EstadosPedido.ENVIADO, "Pedido enviado por el vendedor");
  }

  async modificarCantidadItem(pedidoId, productId, nuevaCantidad) {
    if (nuevaCantidad <= 0) {
      throw new CantidadMenorIgualACeroError(nuevaCantidad);
    }

    const pedido = await this.pedidoRepository.findById(pedidoId);
    if (!pedido) {
      throw new PedidoInexistente(pedidoId);
    }
    validarEstadoPedido(pedido.estado, pedidoId);

    const itemIndex = pedido.items.findIndex(
        i => i.producto._id.toString() === productId
    );

    if (itemIndex === -1) {
      throw new ProductoInexistenteEnPedido(productId, pedidoId);
    }

    const item = pedido.items[itemIndex];
    const diferencia = nuevaCantidad - item.cantidad;
    if (diferencia === 0) {
      return pedido;
    }

    const session = await mongoose.startSession();
    session.startTransaction();
    try {
      await this.stockService.actualizarStock(productId, diferencia, session);

      const pedidoActualizado = await this.pedidoRepository.update(
          pedidoId,
          {$set: {[`items.${itemIndex}.cantidad`]: nuevaCantidad}},
          {new: true, session}
      );

      await session.commitTransaction();
      await session.endSession();
      return pedidoActualizado;
    } catch (error) {
      await session.abortTransaction();
      await session.endSession();
      throw error;
    }
  }

  async cambiarEstadoYNotificar(pedidoId, nuevoEstado, motivo) {
    const pedidoUpdated = await this.pedidoRepository.update(pedidoId, {estado: nuevoEstado}, {new: true});

    await this.notificationService.notificar(pedidoUpdated, motivo)

    return pedidoUpdated;
  }

  async listPedidos() {
    return await this.pedidoRepository.findAllWithPopulate();
  }
}

function validarEstadoPedido(estado, idPedido) {
  if (estado === EstadosPedido.CANCELADO) {
    throw new PedidoCanceladoError(idPedido);
  }
  if (estado === EstadosPedido.ENVIADO) {
    throw new PedidoEntregadoError(idPedido);
  }
}