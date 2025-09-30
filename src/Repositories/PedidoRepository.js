import {PedidoModel} from "../models/PedidoSchema.js";

export class PedidoRepository {
  constructor() {
    this.model = PedidoModel;
  }

  async save(pedido) {
    const nuevoPedido = new this.model(pedido);
    return await nuevoPedido.save();
  }

  async findAll() {
    return await this.model.find().exec();
  }

  async findByIdWithPopulate(id) {
    return this.model.findById(id)
        .populate('comprador')
        .populate('direccionEntrega')
        .populate('items.producto');
  }

  async findAllWithPopulate() {
    return this.model.find()
        .populate('comprador')
        .populate('direccionEntrega')
        .populate('items.producto');
  }
}