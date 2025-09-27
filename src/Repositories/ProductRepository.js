import {ProductoInexistente} from "../Excepciones/ProductoExceptions.js";

export class ProductRepository {
  constructor(db) {
    this._db = db || [];
  }

  getProductById(id) {
    const producto = this._db.find(product => product.id === id);
    if (!producto) {
      throw new ProductoInexistente(id);
    }
    return producto;
  }
}