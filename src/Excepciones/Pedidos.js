export class EstadoInvalidoError extends Error {
  constructor(estado) {
    super(`El estado "${estado}" no es válido.`);
  }
}