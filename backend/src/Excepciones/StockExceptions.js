export class StockInsuficienteError extends Error {
  constructor(mensaje) {
    super(`Stock insuficiente para producto con id ${mensaje}`);
  }
}