import {FactoryNotificacion} from "../Domain/FactoryNotificacion.js";
import {PedidoMapper} from "../dtos/PedidoMapper.js";
import {NotificacionLeida} from "../Excepciones/NotificacionException.js";

export class NotificationService {
  constructor(notificacionRepository, userRepository) {
    this.notificacionRepository = notificacionRepository;
    this.userRepository = userRepository;
  }

  async notificarNuevoPedido(pedidoDoc) {
    try {
      const pedido = PedidoMapper.toDomain(pedidoDoc);

      const notificaciones = FactoryNotificacion.crearSegunPedido(pedido);

      if (!notificaciones || notificaciones.length === 0) return;

      await this.notificacionRepository.saveMany(notificaciones);

      console.log(`✅ Se enviaron ${notificaciones.length} notificaciones para el pedido ${pedidoDoc._id}`);
      console.log(notificaciones);
    } catch (err) {
      console.error("Error generando notificaciones:", err);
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
    const notificacionLeida = await this.notificacionRepository.readNotificacion(id);
    return notificacionLeida;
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