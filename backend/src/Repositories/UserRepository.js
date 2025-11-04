import {UsuarioInexistente} from "../Excepciones/UsuarioExceptions.js";
import {UsuarioModel} from "../Schema/mongoose/UsuarioSchema.js";

export class UserRepository {

  //TODO: implementar/investigar exists()
  constructor() {
    this.model = UsuarioModel;
  }

  async save(usuarioData) {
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
