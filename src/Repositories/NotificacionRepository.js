import {NotificacionModel} from "../models/NotificacionSchema.js";

export class NotificacionRepository {
  constructor() {
    this.model = NotificacionModel;
  }

  async save(notificacion) {
    const nueva = new this.model(notificacion);
    return await nueva.save();
  }

  async saveMany(notificaciones) {
    return await this.model.insertMany(notificaciones);
  }

  async findByUsuario(usuarioId, {leidas} = {}) {
    const query = {usuarioDestino: usuarioId};
    if (leidas !== undefined) query.leida = leidas;
    return await this.model.find(query).exec();
  }
}