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
      return;
    }

    const id = pedido._id ?? pedido.id;
    if (!id) {
      return;
    }

    let pedidoDoc;
    try {
      pedidoDoc = await this.pedidoRepository.findByIdWithPopulate(id);
    } catch (err) {
      pedidoDoc = null;
    }

    if (!pedidoDoc) {
      pedidoDoc = pedido;
    }

    let pedidoMapped;
    try {
      pedidoMapped = PedidoMapper.toDomain(pedido);
    } catch (err) {
      return;
    }

    try {
      pedidoMapped.actualizarEstado(pedido.estado, pedidoMapped.items[0]?.producto?.vendedor, motivo);
    } catch (err) {
    }

    const notificaciones = FactoryNotificacion.crearSegunPedido(pedidoMapped);
    if (!notificaciones || notificaciones.length === 0) return;

    await this.notificacionRepository.saveMany(notificaciones);

    if (this.io) {
      try {
        const compradorId = (pedido.comprador && (pedido.comprador._id ?? pedido.comprador.id)) || (pedidoDoc.comprador && (pedidoDoc.comprador._id ?? pedidoDoc.comprador.id));
        if (compradorId) {
          this.io.to(compradorId.toString()).emit("nueva_notificacion", notificaciones);
        } else {
        }
      } catch (err) {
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