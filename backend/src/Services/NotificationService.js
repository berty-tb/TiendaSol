import {FactoryNotificacion} from "../Domain/Factories/FactoryNotificacion.js";
import {PedidoMapper} from "../mappers/PedidoMapper.js";
import {NotificacionLeida} from "../Excepciones/NotificacionException.js";

export class NotificationService {

  constructor(notificacionRepository, userRepository, pedidoRepository) {
    this.notificacionRepository = notificacionRepository;
    this.userRepository = userRepository;
    this.pedidoRepository = pedidoRepository;
    this.io = null;
  }

  setSocket(io) {
    this.io = io;
  }

  async notificar(pedido, motivo) {
    if (!pedido) {
      console.error("NotificationService.notificar: se recibió 'pedido' nulo o indefinido. Abortando notificación.");
      return;
    }

    const id = pedido._id ?? pedido.id;
    if (!id) {
      console.error("NotificationService.notificar: el pedido no tiene _id/id. Abortando notificación.");
      return;
    }

    let pedidoDoc;
    try {
      pedidoDoc = await this.pedidoRepository.findByIdWithPopulate(id);
    } catch (err) {
      console.error("Error al buscar pedido poblado para notificación:", err);
      pedidoDoc = null;
    }

    if (!pedidoDoc) {
      console.warn("NotificationService.notificar: no se encontró pedido poblado, se usará el objeto proporcionado como fallback.");
      pedidoDoc = pedido;
    }

    let pedidoMapped;
    try {
      pedidoMapped = PedidoMapper.toDomain(pedido);
    } catch (err) {
      console.error("Failed to map pedido for notification:", err);
      return;
    }

    try {
      pedidoMapped.actualizarEstado(pedido.estado, pedidoMapped.items[0]?.producto?.vendedor, motivo);
    } catch (err) {
      console.error("Error al actualizar estado del pedido en el mapper para notificación:", err);
    }

    const notificaciones = FactoryNotificacion.crearSegunPedido(pedidoMapped);
    if (!notificaciones || notificaciones.length === 0) return;

    await this.notificacionRepository.saveMany(notificaciones);

    if (this.io) {
      try {
        const compradorId = (pedido.comprador && (pedido.comprador._id ?? pedido.comprador.id)) || (pedidoDoc.comprador && (pedidoDoc.comprador._id ?? pedidoDoc.comprador.id));
        if (compradorId) {
          console.log("Enviando notificación por socket a usuario:", compradorId);
          this.io.to(compradorId.toString()).emit("nueva_notificacion", notificaciones);
        } else {
          console.warn("No se pudo determinar comprador para emitir notificación por socket.");
        }
      } catch (err) {
        console.error("Error al emitir notificación por socket:", err);
      }
    }
  }

  async listNotifications(id, estado) {
    await this.userRepository.getById(id);

    const filter = buildFilter(id, estado);

    return await this.notificacionRepository.findByUserAndFilter(filter);
  }

  async marcarNotificacionComoLeida(id) {
    const notificacion = await this.notificacionRepository.findById(id);
    if (notificacion.leida) {
      throw new NotificacionLeida(id);
    }
    return await this.notificacionRepository.markAsRead(id);
  }
}


function buildFilter(idUser, estado) {
  let filter = {usuarioDestino: idUser};

  switch (estado) {
    case "leidas":
      filter.leida = true;
      break;
    case "no_leidas":
      filter.leida = false;
      break;
    case "todas":
    default:
      break;
  }

  return filter;
}