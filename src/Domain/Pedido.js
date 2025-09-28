import {CambioEstadoPedido} from "./CambioEstadoPedido.js";
import {EstadosPedido} from "./EstadoPedido.js";
import {EstadoInvalidoError, PedidoInvalido} from "../Excepciones/PedidoExceptions.js";
import {FactoryNotificacion} from "./FactoryNotificacion.js";
import {NotificacionRepository} from "../Repositories/NotificacionRepository.js";
import _ from 'lodash';

const notifRepo = new NotificacionRepository();

//guarda notificaciones en best-effort
function saveNotifs(notifs) {
  if (!notifs) return;
  notifRepo.saveMany(notifs);
}

export class Pedido {
  constructor(comprador, moneda, direccionEntrega, items = []) {
    Pedido.#validarParametros(comprador, items, moneda, direccionEntrega);
    this.comprador = comprador;
    this.items = items;
    this.moneda = moneda;
    this.direccionEntrega = direccionEntrega;
    this.estado = EstadosPedido.PENDIENTE;
    this.fechaCreacion = new Date();
    this.historialEstado = [];

    saveNotifs(FactoryNotificacion.crearSegunPedido(this));
  }

  static #validarParametros(comprador, items, moneda, direccionEntrega) {
    if (_.isNil(comprador) || _.isNil(moneda) || _.isNil(direccionEntrega)) {
      throw new PedidoInvalido(
          `El Pedido necesita comprador, moneda y dirección de entrega; 
       se recibió comprador: ${comprador}, moneda: ${moneda}, dirección: ${direccionEntrega}`
      );
    }

    if (_.isEmpty(items)) {
      throw new PedidoInvalido("El Pedido debe tener al menos un ítem.");
    }
  }


  calcularTotal() {
    return this.items.reduce((total, item) => total + item.subtotal(), 0);
  }

  actualizarEstado(nuevoEstado, usuario, motivo) {
    if (!Object.values(EstadosPedido).includes(nuevoEstado)) {
      throw new EstadoInvalidoError(`Estado ${nuevoEstado} no es válido`);
    }

    this.estado = nuevoEstado;

    const cambioEstado = new CambioEstadoPedido(this, nuevoEstado, usuario, motivo);
    this.historialEstado.push(cambioEstado);

    if (nuevoEstado === EstadosPedido.ENVIADO || nuevoEstado === EstadosPedido.CANCELADO) {
      saveNotifs(FactoryNotificacion.crearSegunPedido(this));
    }
  }

  validarStock() {
    return this.items.every(item => item.estaDisponible());
  }

  getItems() {
    return this.items;
  }

  getComprador() {
    return this.comprador;
  }

  getMoneda() {
    return this.moneda;
  }

  getDireccion() {
    return this.direccionEntrega;
  }
}