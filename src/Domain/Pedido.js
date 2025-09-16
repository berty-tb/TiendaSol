import {CambioEstadoPedido} from "./CambioEstadoPedido.js";
import {EstadosPedido} from "./EstadoPedido.js";
import {EstadoInvalidoError, PedidoInvalido} from "../Excepciones/PedidoExceptions.js"
import { FactoryNotificacion } from "./FactoryNotificacion.js";

export class Pedido {
  constructor(comprador, items, moneda, direccionEntrega){
    Pedido.validarParametros(comprador, items, moneda, direccionEntrega)
    this.comprador = comprador;
    this.items = items || [];
    this.moneda = moneda;
    this.direccionEntrega = direccionEntrega;
    this.estado = EstadosPedido.PENDIENTE //'PENDIENTE';
    this.fechaCreacion = new Date();
    this.historialEstado = [];

    FactoryNotificacion.crearSegunPedido(this);
  }

  static validarParametros(comprador, moneda, direccionEntrega) {
    if ([comprador, moneda, direccionEntrega].some(v => !v)) {
      throw new PedidoInvalido(`El Pedido necesita comprador, moneda y direccionDeEntrega, se recibio comprador: ${comprador}, moneda: ${moneda}, direccion de entrega: ${direccionEntrega}`);
    }
  }

  calcularTotal(){
    //return sumBy(this.items, i => i.subtotal())
    return this.items.reduce((total, item) => total + item.subtotal(), 0);
  }

  actualizarEstado(nuevoEstado, usuario, motivo){
    if(!Object.values(EstadosPedido).includes(nuevoEstado)){
      throw new EstadoInvalidoError('Estado ${nuevoEstado} no es válido');
    }
    this.estado = nuevoEstado;

    const cambioEstado = new CambioEstadoPedido(this, nuevoEstado, usuario, motivo);
    this.historialEstado.push(cambioEstado);

    if(nuevoEstado === EstadosPedido.ENVIADO || nuevoEstado === EstadosPedido.CANCELADO) {
      FactoryNotificacion.crearSegunPedido(this);
    }
  }

  validarStock(){
    //return this.items.all(item => item.estaDisponible());
    return this.items.every(item => item.estaDisponible());
  }
}