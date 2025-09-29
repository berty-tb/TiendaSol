import {ProductoInexistente} from "../Excepciones/ProductoExceptions.js";
import {ProductoModel} from "../models/ProductSchema.js";

export class ProductRepository {
  constructor() {
    this.model = ProductoModel;
  }

  async findById(id) {
    const producto = await this.model.findById(id).exec();

    if (!producto) {
      throw new ProductoInexistente(id);
    }
    return producto;
  }
}