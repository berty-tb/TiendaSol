import {CarritoModel} from "../Schema/mongoose/CarritoSchema.js";

export class CarritoRepository {
  constructor() {
    this.model = CarritoModel;
  }

  async getByUser(idUsuario) {
    let carrito = await this.model
        .findOne({comprador: idUsuario})
        .populate("items.producto")
        .exec();

    if (!carrito) {
      carrito = this.createEmpty(idUsuario)
    }
    return carrito;
  }

  async createEmpty(idUsuario) {
    return await this.model.create({comprador: idUsuario, items: []});
  }

  async addItem(idUsuario, productoId, cantidad) {
    let carrito = await this.getByUser(idUsuario);

    if (!carrito) carrito = await this.createEmpty(idUsuario);

    const itemExistente = carrito.items.find(
        (i) => i.producto._id.toString() === productoId
    );

    if (itemExistente) {
      itemExistente.cantidad += cantidad;
    } else {
      carrito.items.push({producto: productoId, cantidad});
    }

    carrito.actualizadoEn = new Date();
    return await carrito.save();
  }

  async removeItem(idUsuario, productoId) {
    const carrito = await this.getByUser(idUsuario);
    if (!carrito) return null;

    carrito.items = carrito.items.filter(
        (i) => i.producto._id.toString() !== productoId
    );

    carrito.actualizadoEn = new Date();
    return await carrito.save();
  }

  async clear(idUsuario) {
    return this.model.findOneAndUpdate(
        {comprador: idUsuario},
        {items: [], actualizadoEn: new Date()},
        {new: true}
    );
  }
}
