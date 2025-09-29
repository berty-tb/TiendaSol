import {PedidoSchema} from "../Schema/PedidoSchema.js";
import {PedidoREST} from "../dtos/PedidoREST.js";
import {PedidoInvalido} from "../Excepciones/PedidoExceptions.js";
import {ItemInexistente} from "../Excepciones/ItemPedidoExceptions.js";

export class PedidosController {

  constructor(pedidoService) {
    this.pedidoService = pedidoService;
  }

  crearPedido(req, res) {
    try {
      const body = req.body;
      const pedidoParsed = PedidoSchema.safeParse(body);

      if (pedidoParsed.error) {
        return res.status(204).json(pedidoParsed.error.issues);
      }

      const pedido = this.pedidoService.createPedido(pedidoParsed.data.comprador, pedidoParsed.data.moneda, pedidoParsed.data.direccionEntrega, pedidoParsed.data.items);
      res.status(200).json(PedidoREST(pedido));
    } catch (err) {
      if (err instanceof PedidoInvalido || err instanceof ItemInexistente) {
        return res.status(400).json({error: err.message});
      }
      return res.status(500).json({error: err.message});
    }
  }
}