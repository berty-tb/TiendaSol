import {DireccionInexistente} from "../Excepciones/DireccionExpections.js";
import {DireccionModel} from "../models/DireccionSchema.js";

export class DireccionRepository {
  constructor() {
    this.model = DireccionModel;
  }

  async findById(id) {
    const direccion = await this.model.findById(id).exec();
    if (!direccion) {
      throw new DireccionInexistente(id);
    }
    return direccion;
  }
}