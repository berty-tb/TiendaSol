import {ItemPedido} from "../Domain/ItemPedido.js";
import {Pedido} from "../Domain/Pedido.js";

export class PedidoService {
  constructor(productRepository, userRepository, pedidoRepository, direccionRepository, notificationService) {
    this.productRepository = productRepository;
    this.userRepository = userRepository;
    this.pedidoRepository = pedidoRepository;
    this.direccionRepository = direccionRepository;
    this.notificationService = notificationService;
  }

  async createPedido(pedidoData) {
    await this.userRepository.getById(pedidoData.comprador);
    await this.direccionRepository.findById(pedidoData.direccionEntrega);

    const itemsPedido = await Promise.all(
        pedidoData.items.map(async i => {
          const producto = await this.productRepository.findById(i.producto);
          return new ItemPedido(i.producto, i.cantidad, producto.precio);
        })
    );

    const pedido = new Pedido(
        pedidoData.comprador,
        pedidoData.moneda,
        pedidoData.direccionEntrega,
        itemsPedido
    );

    const pedidoGuardado = await this.pedidoRepository.save(pedido);

    const pedidoPopulated = await this.pedidoRepository.findByIdWithPopulate(pedidoGuardado._id)

    this.notificationService.notificarNuevoPedido(pedidoPopulated)
        .catch(err => console.error("Error notificando vendedores:", err));

    return pedidoGuardado;
  }

  async listPedidos() {
    return await this.pedidoRepository.findAllWithPopulate();
  }
}