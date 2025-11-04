import mongoose from "mongoose";

export class CarritoService {
  constructor(carritoRepository, pedidoService, productoRepository, userRepository, direccionRepository) {
    this.carritoRepository = carritoRepository;
    this.pedidoService = pedidoService;
    this.productoRepository = productoRepository;
    this.userRepository = userRepository;
    this.direccionRepository = direccionRepository
  }

  async getCarritoUsuario(idUsuario) {
    await this.userRepository.getById(idUsuario);
    return await this.carritoRepository.getByUser(idUsuario);
  }

  async agregarProducto(idUsuario, productoId, cantidad) {
    await this.productoRepository.findById(productoId)
    await this.userRepository.getById(idUsuario);

    return await this.carritoRepository.addItem(idUsuario, productoId, cantidad);
  }

  async eliminarProducto(idUsuario, productoId) {
    await this.userRepository.getById(idUsuario);

    return await this.carritoRepository.removeItem(idUsuario, productoId);
  }

  async vaciarCarrito(idUsuario) {
    await this.userRepository.findById(idUsuario);

    return await this.carritoRepository.clear(idUsuario);
  }

  async confirmarCarrito(idUsuario, direccionEntrega) {
    await this.userRepository.getById(idUsuario);
    await this.direccionRepository.findById(direccionEntrega);

    const carrito = await this.carritoRepository.getByUser(idUsuario);
    if (!carrito || carrito.items.length === 0) {
      throw new Error("El carrito está vacío");
    }

    const grupos = {};
    for (const item of carrito.items) {
      const vendedorId = item.producto.vendedor.toString();
      if (!grupos[vendedorId]) grupos[vendedorId] = [];
      grupos[vendedorId].push(item);
    }
    const pedidos = [];
    const session = await mongoose.startSession();
    session.startTransaction();
    try {
      for (const [vendedorId, itemsDelVendedor] of Object.entries(grupos)) {
        const pedido = await this.pedidoService.createPedido({
          comprador: idUsuario,
          moneda: itemsDelVendedor[0].producto.moneda,
          direccionEntrega,
          items: itemsDelVendedor
        });
        pedidos.push(pedido);
      }
      await session.commitTransaction();
      await session.endSession();
    } catch (err) {
      await session.abortTransaction();
      await session.endSession();
      throw err;
    }

    await this.carritoRepository.clear(idUsuario);

    return pedidos;
  }
}
