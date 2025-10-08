import {FactoryNotificacion} from "../Domain/FactoryNotificacion.js";
import {PedidoMapper} from "../dtos/PedidoMapper.js";
import { NotificacionLeida } from "../Excepciones/NotificacionException.js";

export class NotificationService {
  constructor(notificacionRepository) {
    this.notificacionRepository = notificacionRepository;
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

  async listarNotificacionesSinLeer(idUsuario){
    return await this.notificacionRepository.listarNotificacionesSinLeer(idUsuario)
  }

  async listarNotificacionesSinLeer(idUsuario){
    return await this.notificacionRepository.listarNotificacionesLeidas(idUsuario)
  }

  async leerNotificacion(id){
    const notificacion = await this.notificacionRepository.findById(id);
    if (notificacion.leida) {
      throw new NotificacionLeida(id);
    }
    const notificacionLeida = await this.notificacionRepository.readNotificacion(id);
    return notificacionLeida;
  }
}
