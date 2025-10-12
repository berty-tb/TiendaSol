export class ItemPedidoInvalido extends Error {
  constructor(mensaje) {
    super(`ItemPedido Invalido: ${mensaje}`);
  }
}

export class ItemInexistente extends Error {
  constructor(id) {
    super(`Item Inexistent con id ${id}`);
  }
}