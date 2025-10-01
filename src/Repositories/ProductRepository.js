import {ProductoInexistente} from "../Excepciones/ProductoExceptions.js";
import {ProductoModel} from "../models/ProductSchema.js";

export class ProductRepository {
  constructor() {
    this.model = ProductoModel;
  }

  async save(productoData) {
    const producto = new this.model(productoData);
    return await producto.save();
  }

  async findAll() {
    return await this.model.find().exec();
  }

  async findById(id) {
    const producto = await this.model.findById(id).exec();

    if (!producto) {
      throw new ProductoInexistente(id);
    }
    return producto;
  }

  async findOneAndUpdate(filter, update, options = {}) {
    return ProductoModel.findOneAndUpdate(filter, update, {
      new: true,
      ...options
    });
  }
}