export class ItemPedidoInvalido extends Error {
  constructor(mensaje) {
    super(`ItemPedido Invalido: ${mensaje}`);
  }
}