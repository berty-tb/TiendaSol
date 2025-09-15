export class CambioDeEstadoInvalido extends Error {
  constructor(mensaje) {
    super(`CambioDeEstado Invalido: ${mensaje}`);
  }
}