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

  async findById(id) {
    return await this.model.findById(id).exec();
  }

  async findByUserAndFilter(filter) {
    return await this.model.find(filter).sort({fecha: -1}).exec();
  }

  async markAsRead(id) {
    return await this.model.findByIdAndUpdate(id, {leida: true, fechaLeida: Date.now()}, {new: true}).exec();
  }

  async markAllAsRead(idUser) {
    return await this.model.updateMany({usuario: idUser, leida: false}, {leida: true}).exec();
  }
}