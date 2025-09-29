import {Usuario} from "../Domain/Usuario.js";

export class UserService {
  constructor(userRepository) {
    this.userRepository = userRepository;
  }

  async createUser(nombre, email, telefono, tipo) {
    const usuario = new Usuario(nombre, email, telefono, tipo);
    return await this.userRepository.save(usuario);
  }

  async listUsers() {
    return await this.userRepository.model.find().exec();
  }
}