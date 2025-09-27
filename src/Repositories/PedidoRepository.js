export class PedidoRepository {
  constructor(db) {
    this._db = db || [];
  }

  savePedido(pedido) {
    pedido.id = this._db.length + 1;
    this._db.push(pedido);
    return pedido;
  }
}