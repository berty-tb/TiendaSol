import {Usuario} from "../Domain/Usuario.js";

export class UserService {
  constructor(userRepository) {
    this.userRepository = userRepository;
  }

  createUser(nombre, email, telefono, tipo) {
    this.userRepository.save(new Usuario(nombre, email, telefono, tipo));
  }
}