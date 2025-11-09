// https://github.com/ddso-utn/2025-2c-tp-2025-2c-ma-tn-grupo-01/blob/main/backend/src/Controller/CheckoutController.js
import {PedidoREST} from "../dtos/PedidoREST.js";
import {ProductoInexistente} from "../Excepciones/ProductoExceptions.js";
import {UsuarioInexistente} from "../Excepciones/UsuarioExceptions.js";
import {DireccionInexistente} from "../Excepciones/DireccionExpections.js";
import {StockInsuficienteError} from "../Excepciones/StockExceptions.js";

export class CheckoutController {
  constructor(checkoutService) {
    this.checkoutService = checkoutService;
  }

  async createFromCart(req, res) {
    try {
      const body = req.body;
      const { comprador, direccionEntrega, items, moneda } = body;

      if (!items || !Array.isArray(items) || items.length === 0) {
        return res.status(400).json({ error: "El carrito debe contener al menos un item" });
      }
      if (!comprador) {
        return res.status(400).json({ error: "El campo comprador es obligatorio" });
      }

      if (typeof direccionEntrega !== "string" || direccionEntrega.trim().length === 0) {
        return res.status(400).json({ error: "direccionEntrega debe ser el id de una dirección existente" });
      }

      const pedidos = await this.checkoutService.separarCarritoEnPedidosPorVendedor({
        comprador,
        direccionEntrega,
        items,
        moneda,
      });

      const pedidosDTO = pedidos.map(PedidoREST);
      return res.status(201).json({ mensaje: "Pedidos generados", pedidos: pedidosDTO });
    } catch (err) {
      console.error("CheckoutController.createFromCart error:", err);

      if (err instanceof UsuarioInexistente || err instanceof ProductoInexistente || err instanceof DireccionInexistente) {
        return res.status(400).json({ error: err.message });
      }
      if (err instanceof StockInsuficienteError) {
        return res.status(409).json({ error: err.message });
      }

      return res.status(500).json({ error: err.message || "Error procesando checkout" });
    }
  }
}