// src/Infra/NotificacionRepository.js
export class NotificacionRepository {
  constructor() {
    this._db = [];
  }

  save(notificacion) {
    this._db.push(notificacion);
    return notificacion;
  }

  saveMany(notificaciones) {
    notificaciones.forEach(n => this.save(n));
    return notificaciones;
  }

  findByUsuario(usuarioId, {leidas} = {}) {
    return this._db.filter(n =>
        n.usuarioDestino?.id === usuarioId && (leidas === undefined || n.leida === leidas)
    );
  }
}