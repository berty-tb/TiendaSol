export class EstadoInvalidoError extends Error {
  constructor(estado) {
    super(`El estado "${estado}" no es válido.`);
  }
}

export class PedidoInvalido extends Error {
  constructor(mensaje) {
    super(`Pedido Invalido: ${mensaje}`);
  }
}