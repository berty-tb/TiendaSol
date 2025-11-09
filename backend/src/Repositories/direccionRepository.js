import {DireccionInexistente} from "../Excepciones/DireccionExpections.js";
import {DireccionModel} from "../Schema/mongoose/DireccionSchema.js";

export class DireccionRepository {
  constructor() {
    this.model = DireccionModel;
  }

  async save(direccionData) {
    const usuario = new this.model(direccionData);
    return await usuario.save();
  }

  async findAll() {
    return await this.model.find().exec();
  }

  async findById(id) {
    const direccion = await this.model.findById(id).exec();
    if (!direccion) {
      throw new DireccionInexistente(id);
    }
    return direccion;
  }

  async findByUserId(userId) {
    return await this.model.find({usuario: userId}).exec();
  }
}