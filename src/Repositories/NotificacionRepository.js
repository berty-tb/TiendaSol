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

  async findByUsuario(usuarioId, {leidas} = {}) {
    const query = {usuarioDestino: usuarioId};
    if (leidas !== undefined) query.leida = leidas;
    return await this.model.find(query).populate('usuarioDestino', 'nombre');
  }

  async findUnreadByUser(idUser){
    return await this.model.findByUsuario(idUser, {leidas: false})

  }

  async findReadByUser(idUser){
    return await this.model.findByUsuario(idUser, {leidas: true})
  }

  async readNotifiacion(id){
    return this.model.findByIdAndUpdate(id, {leida: true})
  }
}