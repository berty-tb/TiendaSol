import {ItemPedido} from "../Domain/ItemPedido.js";
import {ProductRepository} from "../Repositories/ProductRepository.js";
import {PedidoRepository} from "../Repositories/PedidoRepository.js";
import {Pedido} from "../Domain/Pedido.js";
import {UserRepository} from "../Repositories/UserRepository.js";

export class PedidoService {
  constructor(productRepository, userRepository, pedidoRepository) {
    this.productRepository = productRepository || new ProductRepository();
    this.userRepository = userRepository || new UserRepository();
    this.pedidoRepository = pedidoRepository || new PedidoRepository();
  }

  crearPedido(compradorId, moneda, direccionEntrega, items) {
    const comprador = this.userRepository.getUserById(compradorId);
    const itemsPedido = items.map(i => (
        new ItemPedido(
            this.productRepository.getProductById(i.id), //va a tener que ser un await
            i.cantidad,
            i.precioUnitario
        )
    ));
    return this.pedidoRepository.savePedido(new Pedido(comprador, moneda, direccionEntrega, itemsPedido));
  }

}