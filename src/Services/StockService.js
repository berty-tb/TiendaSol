import {StockError} from "../Excepciones/StockExceptions.js";
import {ItemPedido} from "../Domain/ItemPedido.js";

export class StockService {
  constructor(productRepository) {
    this.productRepository = productRepository;
  }

  async reservarStock(items, session) {
    const itemsPedido = [];

    for (const i of items) {
      const producto = await this.productRepository.findOneAndUpdate(
          {_id: i.producto, stock: {$gte: i.cantidad}},
          {$inc: {stock: -i.cantidad}},
          {new: true, session}
      );

      if (!producto) {
        throw new StockError(`Stock insuficiente para producto ${i.producto}`);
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

  //si la diferencia es 0, estaria bueno que ni se llame para no hablar con la base de datos al pedo
  async actualizarStock(product, diferencia, session) {
    const productoActualizado = await this.productRepository.findOneAndUpdate(
        {_id: product, stock: {$gte: diferencia}},
        {$inc: {stock: -diferencia}},
        {new: true, session}
    )
    return productoActualizado;
  }


}