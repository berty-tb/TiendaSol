import {NotificacionInvalida} from "../Excepciones/NotificacionException.js";
import _ from 'lodash';

export class Notificacion {
  constructor(usuarioDestino, mensaje) {
    Notificacion.#validarParametros(usuarioDestino, mensaje);
    this.usuarioDestino = usuarioDestino;
    this.mensaje = mensaje;
    this.fechaAlta = new Date();
    this.leida = false;
    this.fechaLeida = null;
  }

  static #validarParametros(usuarioDestino, mensaje) {
    if (_.isNil(usuarioDestino) || _.isNil(mensaje)) {
      throw new NotificacionInvalida(
          `La Notificacion requiere usuarioDestino y mensaje, se recibio usuarioDestino: ${usuarioDestino}, mensaje: ${mensaje}`
      );
    }
  }

  marcarComoLeida() {
    this.leida = true;
    this.fechaLeida = new Date();
  }
}