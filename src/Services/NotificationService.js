import {FactoryNotificacion} from "../Domain/Factories/FactoryNotificacion.js";
import {PedidoMapper} from "../dtos/PedidoMapper.js";
import {NotificacionLeida} from "../Excepciones/NotificacionException.js";
import {EstadosPedido} from "../Domain/EstadoPedido.js";

export class NotificationService {
  constructor(notificacionRepository, userRepository) {
    this.notificacionRepository = notificacionRepository;
    this.userRepository = userRepository;
  }

  async notificarNuevoPedido(pedidoDoc) {
    const pedido = PedidoMapper.toDomain(pedidoDoc);

    const notificaciones = FactoryNotificacion.crearSegunPedido(pedido);

    if (!notificaciones || notificaciones.length === 0) return;

    await this.notificacionRepository.saveMany(notificaciones);

    console.log(`✅ Se enviaron ${notificaciones.length} notificaciones para el pedido ${pedidoDoc._id}`);
  }

  async notificarConfirmacionPedido(pedidoDoc) {
    const pedido = PedidoMapper.toDomain(pedidoDoc);

    //todo list ver que hacer con esto del usuario...
    pedido.actualizarEstado(EstadosPedido.CONFIRMADO, "68e988fd9da18e77865ead2d", "Confirmacion de pedido")

    const notificacion = FactoryNotificacion.crearSegunPedido(pedido);

    if (!notificacion) return;

    await this.notificacionRepository.save(notificacion);

    console.log(`✅ Se envio una notificacion para el pedido ${pedidoDoc._id}`);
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