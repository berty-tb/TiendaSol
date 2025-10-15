import {StockInsuficienteError} from "../Excepciones/StockExceptions.js";
import {ItemPedido} from "../Domain/ItemPedido.js";

export class StockService {
  constructor(productRepository) {
    this.productRepository = productRepository;
  }

  async reservarStock(items, session) {
    const itemsPedido = [];

    for (const i of items) {
      const producto = await this.productRepository.findOneAndUpdate(
          await this.actualizarStock(i.producto, i.cantidad, session)
      );

      if (!producto) {
        throw new StockInsuficienteError(i.producto);
      }

      itemsPedido.push(new ItemPedido(i.producto, i.cantidad, producto.precio));
    }

    return itemsPedido;
  }

  async liberarStock(items) {
    await Promise.all(items.map(i =>
        this.productRepository.findOneAndUpdate(
            {_id: i.producto},
            {$inc: {stock: i.cantidad}},
            {new: true}
        )
    ));
  }

  async actualizarStock(product, diferencia, session) {
    const productoActualizado = await this.productRepository.findOneAndUpdate(
        //TODO: reificar esto para que el service no conozca tanto la implementacion de la db
        {_id: product, stock: {$gte: diferencia}},
        {$inc: {stock: -diferencia}},
        {new: true, session}
    )
    if (!productoActualizado) {
      throw new StockInsuficienteError(product);
    }
  }
}