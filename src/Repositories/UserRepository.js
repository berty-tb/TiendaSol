import {UsuarioInexistente} from "../Excepciones/UsuarioExceptions.js";
import {UsuarioModel} from "../models/UsuarioSchema.js";

export class UserRepository {
  constructor() {
    this.model = UsuarioModel;
  }

  async save(usuarioData) {
    console.log(usuarioData);
    const usuario = new this.model(usuarioData);
    return await usuario.save()
  }

  async getById(id) {
    const usuario = await this.model.findById(id).exec();
    if (!usuario) {
      throw new UsuarioInexistente(id);
    }
    return usuario;
  }

  async findAll() {
    return await this.model.find().exec();
  }

  async findByEmail(email) {
    const usuario = await this.model.findOne({email}).exec();

    if (!usuario) {
      throw new UsuarioInexistente(email);
    }

    return usuario;
  }
}
