import {PedidoSchema} from "../Schema/PedidoSchema.js";
import {PedidoREST} from "../dtos/PedidoREST.js";
import {PedidoInvalido} from "../Excepciones/PedidoExceptions.js";
import {ItemInexistente} from "../Excepciones/ItemPedidoExceptions.js";
import {StockError} from "../Excepciones/StockExceptions.js";

export class PedidosController {

  constructor(pedidoService) {
    this.pedidoService = pedidoService;
  }

  async crearPedido(req, res) {
    try {
      const body = req.body;
      const pedidoParsed = PedidoSchema.safeParse(body);

      if (pedidoParsed.error) {
        return res.status(400).json(pedidoParsed.error.issues);
      }

      await this.pedidoService.createPedido(pedidoParsed.data);
      res.status(200).end();
    } catch (err) {
      if (err instanceof PedidoInvalido || err instanceof ItemInexistente) {
        return res.status(400).json({error: err.message});
      }
      if (err instanceof StockError) {
        return res.status(409).json({error: err.message});
      }
      return res.status(500).json({error: err.message});
    }
  }

  async listarPedidos(req, res) {
    try {
      const pedidos = await this.pedidoService.listPedidos();
      const pedidosDTO = pedidos.map(PedidoREST);
      return res.status(200).json(pedidosDTO);
    } catch (err) {
      if (err instanceof PedidoInvalido) {
        return res.status(400).json({error: err.message});
      }
      return res.status(500).json({error: err.message});
    }
  }
}