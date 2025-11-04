export class CarritoInexistente extends Error {
  constructor(idUsuario) {
    super(`No se encontro carrito para el usuario con ID ${idUsuario}.`);
  }
}