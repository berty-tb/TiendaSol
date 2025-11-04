import {CambioDeEstadoInvalido} from "../Excepciones/CambioDeEstadoExceptions.js";
import _ from "lodash";

export class CambioEstadoPedido {
  constructor(Pedido, EstadoPedido, usuario, motivo) {
    CambioEstadoPedido.#validarParametros(Pedido, EstadoPedido, usuario, motivo)
    this.fechaCambio = new Date();
    this.estadoPedido = EstadoPedido;
    this.Pedido = Pedido;
    this.usuario = usuario;
    this.motivo = motivo;
  }

  static #validarParametros(Pedido, EstadoPedido, usuario, motivo) {
    if (_.isNil(EstadoPedido) || _.isNil(Pedido) || _.isNil(usuario) || _.isNil(motivo)) {
      throw new CambioDeEstadoInvalido(
          `El CambioDeEstadio necesita pedido, estadoPedido, Usuario y motivo, se recibio 
          Pedido: ${Pedido}, EstadoPedido: ${EstadoPedido}, Usuario: ${usuario}, motivo: ${motivo}`
      );
    }
  }
}