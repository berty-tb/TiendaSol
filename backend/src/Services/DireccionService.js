import {DireccionEntrega} from "../Domain/DireccionEntrega.js";

export class DireccionService {

  constructor(direccionRepository, userRepository) {
    this.direccionRepository = direccionRepository;
    this.userRepository = userRepository;
  }

  async createDireccion(direccData) {
    await this.userRepository.getById(direccData.usuario);

    const direccion = new DireccionEntrega(
        direccData.calle,
        direccData.altura,
        direccData.piso,
        direccData.departamento,
        direccData.codigoPostal,
        direccData.ciudad,
        direccData.provincia,
        direccData.pais,
        direccData.lat,
        direccData.lon,
        direccData.usuario,
    );
    return await this.direccionRepository.save(direccion);
  }

  async listDirecciones() {
    return await this.direccionRepository.findAll()
  }

  async listDireccionesDeUnUsuario(userId) {
    await this.userRepository.getById(userId);
    return await this.direccionRepository.findByUserId(userId);
  }
}
