export class ProductoInvalido extends Error {
  constructor(mensaje) {
    super(`Producto Invalido: 
              El Producto necesita vendedor, título, descripción, categorías, precio, moneda y stock. 
              Se recibió -> ${mensaje}`);
  }
}

export class ProductoInexistente extends Error {
  constructor(id) {
    super(`Producto Inexistente con id ${id}`);
  }
}

export class ProductoInexistenteEnPedido extends Error {
  constructor(idProducto, idPedido) {
    super(`El producto con id ${idProducto} no existe en el pedido ${idPedido}`);
  }
}