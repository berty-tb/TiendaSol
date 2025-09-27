export class ProductoInvalido extends Error {
  constructor(mensaje) {
    super(`Producto Invalido: 
              El Producto necesita vendedor, título, descripción, categorías, precio, moneda, stock y fotos. 
              Se recibió -> ${mensaje}`);
  }
}

export class ProductoInexistente extends Error {
  constructor(id) {
    super(`Producto Inexistente con id ${id}`);
  }
}