import {UsuarioInexistente} from "../Excepciones/UsuarioExceptions.js";
import {UsuarioModel} from "../models/UsuarioSchema.js";

export class UserRepository {
  constructor() {
    this.model = UsuarioModel;
  }

  async getUserById(id) {
    const user = await this.model.findById(id).exec();

    if (!user) {
      throw new UsuarioInexistente(id);
    }
    return user;
  }
}
