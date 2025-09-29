import {ItemPedido} from "../Domain/ItemPedido.js";
import {Pedido} from "../Domain/Pedido.js";

export class PedidoService {
  constructor(productRepository, userRepository, pedidoRepository, direccionRepository) {
    this.productRepository = productRepository;
    this.userRepository = userRepository;
    this.pedidoRepository = pedidoRepository;
    this.direccionRepository = direccionRepository;
  }

  async crearPedido(compradorId, moneda, direccEntregaId, items) {
    await this.userRepository.getUserById(compradorId);
    await this.direccionRepository.findById(direccEntregaId);

    const itemsPedido = items.map(i => (
        new ItemPedido(
            this.productRepository.findById(i.id),
            i.cantidad,
            i.precioUnitario
        )
    ));

    return this.pedidoRepository.save(new Pedido(compradorId, moneda, direccEntregaId, itemsPedido));
  }
}