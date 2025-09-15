import {CambioEstadoPedido} from "./CambioEstadoPedido.js";
import {EstadosPedido} from "./EstadoPedido.js";
import {EstadoInvalidoError, PedidoInvalido} from "../Excepciones/PedidoExceptions.js"

class Pedido {
  constructor(comprador, items, moneda, direccionEntrega){
    validarParametros(comprador, items, moneda, direccionEntrega)
    this.comprador = comprador;
    this.items = items || [];
    this.moneda = moneda;
    this.direccionEntrega = direccionEntrega;
    this.estado = 'PENDIENTE';
    this.fechaCreacion = new Date();
    this.historialEstado = [];
  }

  static validarParametros(comprador, moneda, direccionEntrega) {
    if ([comprador, moneda, direccionEntrega].some(v => !v)) {
      throw new PedidoInvalido(`El Pedido necesita comprador, moneda y direccionDeEntrega, se recibio comprador: ${comprador}, moneda: ${moneda}, direccion de entrega: ${direccionEntrega}`);
    }
  }

  calcularTotal(){
    return sumBy(this.items, i => i.subtotal())
  }

  actualizarEstado(nuevoEstado, usuario, motivo){
    if(!Object.values(EstadosPedido).includes(nuevoEstado)){
      throw new EstadoInvalidoError('Estado ${nuevoEstado} no es válido');
    }
    this.estado = nuevoEstado;

    const cambioEstado = new CambioEstadoPedido(this, nuevoEstado, usuario, motivo);
    this.historialEstado.push(cambioEstado);
  }

  validarStock(){
    return this.items.all(item => item.estaDisponible());
  }
}