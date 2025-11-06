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
    const pedidoDoc = await this.pedidoRepository.findByIdWithPopulate(pedido._id);

    const pedidoMapped = PedidoMapper.toDomain(pedidoDoc);
    pedidoMapped.actualizarEstado(pedido.estado, pedidoMapped.items[0].producto.vendedor, motivo);

    const notificaciones = FactoryNotificacion.crearSegunPedido(pedidoMapped);
    if (!notificaciones || notificaciones.length === 0) return;

    await this.notificacionRepository.saveMany(notificaciones);

    if (this.io) {
      console.log("Enviando notificación por socket a usuario:", pedido.comprador._id);
      this.io.to(pedido.comprador._id.toString()).emit("nueva_notificacion", notificaciones);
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