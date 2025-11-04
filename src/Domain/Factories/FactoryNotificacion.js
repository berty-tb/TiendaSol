import {Notificacion} from '../Notificacion.js';
import {EstadosPedido} from '../EstadoPedido.js';

export class FactoryNotificacion {

  static MENSAJES_ESTADO = {
    [EstadosPedido.ENVIADO]: 'El pedido fue enviado.',
    [EstadosPedido.CANCELADO]: 'El pedido fue cancelado.',
  };

  static crearSegunEstadoPedido(estado) {
    return this.MENSAJES_ESTADO[estado]
  }

  static crearSegunPedido(pedido) {
    switch (pedido.estado) {
      case EstadosPedido.PENDIENTE:
        return this.notificacionNuevoPedido(pedido);
      case EstadosPedido.ENVIADO:
        return [this.notificacionPedidoEnviado(pedido)];
      case EstadosPedido.CANCELADO:
        return this.notificacionPedidoCancelado(pedido);
      case EstadosPedido.CONFIRMADO:
        return this.notificacionConfirmacionPedido(pedido);
      default:
        return
    }
  }

  static notificacionNuevoPedido(pedido) {
    const productosTexto = pedido.getItems().map(item => `${item.getProducto().getTitulo()} (x${item.getCantidad()})`).join(', ');
    const mensaje = `Nuevo pedido realizado por ${pedido.getComprador().getNombre()}. ` +
        `Productos: ${productosTexto}. ` +
        `Total: ${pedido.calcularTotal()} ${pedido.getMoneda()}. ` +
        `Direccion de entrega: ${pedido.getDireccion().getDireccionCompleta()}.`;

    const vendedores = this.obtenerVendedores(pedido);
    return vendedores.map(v => new Notificacion(v, mensaje));
  }

  static notificacionPedidoEnviado(pedido) {
    const mensaje = `${this.crearSegunEstadoPedido(EstadosPedido.ENVIADO)} Fecha de envio: ${new Date().toLocaleDateString()}.`;
    return new Notificacion(pedido.getComprador().getNombre(), mensaje);
  }

  static notificacionPedidoCancelado(pedido) {
    const mensaje = `El comprador ${pedido.getComprador().getNombre()} cancelo el pedido.`;

    const vendedores = this.obtenerVendedores(pedido);
    return vendedores.map(v => new Notificacion(v, mensaje));
  }

  static obtenerVendedores(pedido) {
    return pedido.items.map(item => item.getProducto().getVendedor());
  }

  static notificacionConfirmacionPedido(pedido) {
    const mensaje = `El vendedor ${pedido.getComprador().getNombre()} confirmo el pedido.`;
    return new Notificacion(pedido.getComprador().getNombre(), mensaje);
  }
}