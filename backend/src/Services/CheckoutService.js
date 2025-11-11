import mongoose from 'mongoose';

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

    await this.userRepository.getById(String(comprador));
    await this.direccionRepository.findById(String(direccionEntrega));

    const session = await mongoose.startSession();
    try {
      session.startTransaction();

      const grupos = {};
      for (const it of items) {
        const prodId = String(it.producto);
        const cantidad = Number(it.cantidad) || 0;

        if (!prodId) {
          throw new Error(`Producto inválido en el carrito: ${JSON.stringify(it)}`);
        }
        if (cantidad <= 0) {
          throw new Error(`Cantidad inválida para el producto ${prodId}: ${it.cantidad}`);
        }

        const producto = await this.productRepository.findById(prodId, {session});

        if (!producto) {
          throw new Error(`Producto no encontrado: ${prodId}`);
        }

        const vendedorId = (producto.vendedor?._id ?? producto.vendedor)?.toString?.() ?? String(producto.vendedor || 'unknown');

        if (!grupos[vendedorId]) grupos[vendedorId] = [];
        grupos[vendedorId].push({ producto, cantidad });
      }

      const pedidosCreados = [];

      for (const itemsDelVendedor of Object.values(grupos)) {
        const itemsPayload = itemsDelVendedor.map((i) => ({
          producto: String(i.producto._id ?? i.producto),
          cantidad: Number(i.cantidad)
        }));

        const pedidoData = {
          comprador: String(comprador),
          moneda: moneda,
          direccionEntrega: String(direccionEntrega),
          items: itemsPayload,
          session
        };

        const pedido = await this.pedidoService.createPedido(pedidoData);
        pedidosCreados.push(pedido);
      }

      await session.commitTransaction();
      await session.endSession();

      return pedidosCreados;
    } catch (err) {
      try {
        await session.abortTransaction();
      } catch (abortErr) {
        console.error("Failed to abort checkout transaction:", abortErr);
      }
      try {
        await session.endSession();
      } catch (endErr) {
      }
      throw err;
    }
  }
}