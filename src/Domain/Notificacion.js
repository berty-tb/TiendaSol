import {NotificacionInvalida} from "../Excepciones/NotificacionException.js";

export class Notificacion {
  constructor(usuarioDestino, mensaje) {
    // Notificacion.validarParametros(usuarioDestino, mensaje);
    //this.id = crypto.randomUUID();
    this.usuarioDestino = usuarioDestino;
    this.mensaje = mensaje;
    this.fechaAlta = new Date();
    this.leida = false;
    this.fechaLeida = null;
  }

  static validarParametros(usuarioDestino, mensaje) {
    if ([usuarioDestino, mensaje].some(v => !v)) {
      throw new NotificacionInvalida(
          `La Notificacion usuarioDestino y mensaje, se recibio usuarioDestino: ${usuarioDestino}, mensaje: ${mensaje}`
      );
    }
  }

  marcarComoLeida() {
    this.leida = true;
    this.fechaLeida = new Date();
  }
}