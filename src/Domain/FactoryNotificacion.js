import { Notificacion } from './Notificacion.js';
import { EstadosPedido } from './EstadoPedido.js';

export class FactoryNotificacion {
    
    static crearSegunEstadoPedido(estado) {
        return this.MENSAJES_ESTADO[estado]
    }

    static MENSAJES_ESTADO = {
        [EstadosPedido.ENVIADO]: 'El pedido fue enviado.',
        [EstadosPedido.CANCELADO]: 'El pedido fue cancelado.',
    };


    static crearSegunPedido(pedido) {
        switch (pedido.estado) {
            case EstadosPedido.PENDIENTE:
                return this.notificacionNuevoPedido(pedido);//nuevo pedido
            case EstadosPedido.ENVIADO:
                return this.notificacionPedidoEnviado(pedido);//pedido enviado
            case EstadosPedido.CANCELADO:
                return this.notificacionPedidoCancelado(pedido);//pedido cancelado
            default:
                // no es necesariamente un error que no exista una notificacion para un estado
                throw new Error(`No hay notificacion definida para el estado ${pedido.estado}`);
        }
    }

    static notificacionNuevoPedido(pedido) {
        // estan rompiendo el encapsulamiento de los objetos pidiendoles atributos
        // privados en cadena, estaria bueno tener metodos que deleguen eso a los
        // objetos correspondientes
        const productosTexto = pedido.items.map(item => `${item.producto.titulo} (x${item.cantidad})`).join(', ');
        const mensaje = `Nuevo pedido realizado por ${pedido.comprador.nombre}. ` +
                        `Productos: ${productosTexto}. ` +
                        `Total: ${pedido.calcularTotal()} ${pedido.moneda.nombre}. ` +
                        `Direccion de entrega: ${pedido.direccionEntrega.direccion}.`;

        const vendedores = this.obtenerVendedores(pedido);
        return vendedores.map(v => new Notificacion(v, mensaje)); 
    } //si se cancela/crea un pedido, notifica al vendedor
      //pero el pedido puede tener varios items=>varios productos=>varios vendedores
      //devuelvo una notificacion a cada vendedor
      // (otra opcion hubiera sido crear una notificacion para todos los vendedores, pero notificacion tendria que soportar varios usuarios destino)

    static notificacionPedidoEnviado(pedido) {
        const mensaje = `${this.crearSegunEstadoPedido(EstadosPedido.ENVIADO)} Fecha de envio: ${new Date().toLocaleDateString()}.`;
        return new Notificacion(pedido.comprador, mensaje);
    }

    static notificacionPedidoCancelado(pedido) {
        const mensaje = `El comprador ${pedido.comprador.nombre} cancelo el pedido.`;

        const vendedores = this.obtenerVendedores(pedido);
        return vendedores.map(v => new Notificacion(v, mensaje));
    }

    // por qué es estático?
    static obtenerVendedores(pedido) {
        return pedido.items.map(item => item.producto.vendedor);
    }
}