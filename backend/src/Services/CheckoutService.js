import {ProductoInexistente} from "../Excepciones/ProductoExceptions.js";
import {UsuarioInexistente} from "../Excepciones/UsuarioExceptions.js";
import {DireccionInexistente} from "../Excepciones/DireccionExpections.js";
import {StockInsuficienteError} from "../Excepciones/StockExceptions.js";

export class CheckoutService {
  constructor(productRepository, pedidoService, userRepository, direccionRepository) {
    this.productRepository = productRepository;
    this.pedidoService = pedidoService;
    this.userRepository = userRepository;
    this.direccionRepository = direccionRepository;
  }

  async createOrdersFromCart({ comprador, direccionEntrega, items = [], moneda }) {
    if (!Array.isArray(items) || items.length === 0) {
      throw new Error("El carrito debe contener al menos un item");
    }

    if (!comprador) {
      throw new UsuarioInexistente("comprador");
    }

    await this.userRepository.getById(comprador);

    if (typeof direccionEntrega === "string") {
      await this.direccionRepository.findById(direccionEntrega);
    } else if (direccionEntrega && typeof direccionEntrega === "object") {
    } else {
      throw new DireccionInexistente("direccionEntrega");
    }

    const grupos = {};
    for (const it of items) {
      const prodId = it.producto;
      const cantidad = it.cantidad;

      if (!prodId) {
        throw new ProductoInexistente(prodId);
      }

      const producto = await this.productRepository.findById(prodId);
      if (!producto) {
        throw new ProductoInexistente(prodId);
      }

      const vendedorId = producto.vendedor._id.toString()

      if (!grupos[vendedorId]) grupos[vendedorId] = [];
      grupos[vendedorId].push({ producto, cantidad });
    }

    const pedidosCreados = [];
    try {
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
    } catch (err) {
      if (err instanceof StockInsuficienteError) throw err;
      throw err;
    }

    return pedidosCreados;
  }
}