import {FactoryNotificacion} from "../Domain/Factories/FactoryNotificacion.js";
import {PedidoMapper} from "../dtos/PedidoMapper.js";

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
}
