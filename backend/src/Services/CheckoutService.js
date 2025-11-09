export class CheckoutService {
  constructor(productRepository, pedidoService, userRepository, direccionRepository) {
    this.productRepository = productRepository;
    this.pedidoService = pedidoService;
    this.userRepository = userRepository;
    this.direccionRepository = direccionRepository;
  }

  async separarCarritoEnPedidosPorVendedor({ comprador, direccionEntrega, items = [], moneda }) {
    if (!Array.isArray(items) || items.length === 0) {
      throw new Error("El carrito debe contener al menos un item");
    }

    await this.userRepository.getById(comprador);

    await this.direccionRepository.findById(direccionEntrega);

    const grupos = {};
    for (const it of items) {
      const prodId = it.producto;
      const cantidad = it.cantidad;

      const producto = await this.productRepository.findById(prodId);

      const vendedorId = producto.vendedor._id.toString()

      if (!grupos[vendedorId]) grupos[vendedorId] = [];
      grupos[vendedorId].push({ producto, cantidad });
    }

    const pedidosCreados = [];
    for (const [vendedorId, itemsDelVendedor] of Object.entries(grupos)) {
      const itemsPayload = itemsDelVendedor.map((i) => ({
        producto: i.producto._id ?? i.producto,
        cantidad: i.cantidad
      }));

      const pedidoData = {
        comprador,
        moneda: moneda,
        direccionEntrega,
        items: itemsPayload
      };

      const pedido = await this.pedidoService.createPedido(pedidoData);
      pedidosCreados.push(pedido);
    }

    return pedidosCreados;
  }
}