import {PedidoModel} from "../Schema/mongoose/PedidoSchema.js";

export class PedidoRepository {
  constructor() {
    this.model = PedidoModel;
  }

  async save(pedido, options = {}) {
    const nuevoPedido = new this.model(pedido);
    return await nuevoPedido.save(options);
  }

  async findAll() {
    return await this.model.find().exec();
  }

  async findByIdWithPopulate(id, options = {}) {
    let query = this.model.findById(id);
    if (options.session) query = query.session(options.session);
    return query
        .populate('comprador')
        .populate('direccionEntrega')
        .populate({ path: 'items.producto', populate: { path: 'vendedor', select: 'nombre _id' } })
        .exec();
  }

  async findAllWithPopulate() {
    return this.model.find()
        .populate('comprador')
        .populate('direccionEntrega')
        .populate({ path: 'items.producto', populate: { path: 'vendedor', select: 'nombre _id' } });
  }

  async update(id, cambios, options = {}) {
    // Use the query so we can populate the returned document.
    const query = PedidoModel.findByIdAndUpdate(
        id,
        cambios,
        {new: true, ...options}
    );

    return query
        .populate('comprador')
        .populate('direccionEntrega')
        .populate({ path: 'items.producto', populate: { path: 'vendedor', select: 'nombre _id' } })
        .exec();
  }

  async findById(id, options = {}) {
    let query = this.model.findById(id);
    if (options.session) query = query.session(options.session);
    return await query.exec();
  }

  async findByUser(userId) {
    return this.model.find({comprador: userId})
        .populate('direccionEntrega')
        .populate({ path: 'items.producto', populate: { path: 'vendedor', select: 'nombre _id' } });
  }
}