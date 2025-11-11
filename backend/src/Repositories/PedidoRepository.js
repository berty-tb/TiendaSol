import {PedidoModel} from "../Schema/mongoose/PedidoSchema.js";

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


  async update(id, cambios) {
    return PedidoModel.findByIdAndUpdate(
        id,
        cambios,
        {new: true}
    );
  }

  async findById(id) {
    return await this.model.findById(id).exec();
  }

  async findByUser(userId) {
    return this.model.find({comprador: userId})
        .populate('direccionEntrega')
        .populate('items.producto');
  }
}