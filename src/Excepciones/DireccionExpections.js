export class DireccionInvalida extends Error {
  constructor(mensaje) {
    super(`Direccion Invalido: ${mensaje}`);
  }
}