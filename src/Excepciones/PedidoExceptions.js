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

export class PedidoInexistente extends Error {
  constructor(mensaje) {
    super(`Pedido inexistente con id: ${mensaje}`);
  }
}

export class PedidoCanceladoError extends Error {
  constructor(mensaje) {
    super(`No se puede modificar el pedido con id ${mensaje} porque está cancelado.`);
  }
}

export class PedidoEntregadoError extends Error {
  constructor(mensaje) {
    super(`No se puede modificar el pedido con id ${mensaje} porque ya fue entregado.`);
  }
}

export class CantidadMenorIgualACeroError extends Error {
  constructor(mensaje) {
    super(`La cantidad debe ser mayor a cero. Se recibió: ${mensaje}`);
  }
}

export class PedidoConfirmadoError extends Error {
  constructor(mensaje) {
    super(`No se puede modificar el pedido con id ${mensaje} porque ya fue confirmado.`);
  }
}