import {Usuario} from "../Domain/Usuario.js";

export class UserService {
  constructor(userRepository) {
    this.userRepository = userRepository;
  }

  async createUser(userData) {
    const usuario = new Usuario(userData.nombre, userData.email, userData.telefono, userData.tipo);
    return await this.userRepository.save(usuario);
  }

  async listUsers() {
    return await this.userRepository.findAll();
  }
}