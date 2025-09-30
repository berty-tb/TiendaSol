import {ItemPedido} from "../Domain/ItemPedido.js";
import {Pedido} from "../Domain/Pedido.js";

export class PedidoService {
  constructor(productRepository, userRepository, pedidoRepository, direccionRepository) {
    this.productRepository = productRepository;
    this.userRepository = userRepository;
    this.pedidoRepository = pedidoRepository;
    this.direccionRepository = direccionRepository;
  }

  async createPedido(pedidoData) {
    await this.userRepository.getById(pedidoData.comprador);
    await this.direccionRepository.findById(pedidoData.direccionEntrega);

    const itemsPedido = pedidoData.items.map(i => (
        new ItemPedido(
            this.productRepository.findById(i.id),
            i.cantidad,
            i.precioUnitario
        )
    ));

    const pedido = new Pedido(
        pedidoData.comprador,
        pedidoData.moneda,
        pedidoData.direccionEntrega,
        itemsPedido
    );

    return await this.pedidoRepository.save(pedido);
  }

  async listPedidos() {
    return await this.pedidoRepository.findAll();
  }
}