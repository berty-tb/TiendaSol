import {PedidoSchema} from "../Schema/zod/PedidoSchema.js";
import {PedidoREST} from "../dtos/PedidoREST.js";
import {CantidadMenorIgualACeroError, PedidoInexistente, PedidoInvalido} from "../Excepciones/PedidoExceptions.js";
import {ItemInexistente} from "../Excepciones/ItemPedidoExceptions.js";
import {StockInsuficienteError} from "../Excepciones/StockExceptions.js";
import {UsuarioInexistente} from "../Excepciones/UsuarioExceptions.js";

export class PedidosController {
  //TODO: usar alguna constante mas expresiva para los codigos de error
  //ej: status(CODIGO_ERROR.badRequest())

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

      const pedido = await this.pedidoService.createPedido(pedidoParsed.data);
      return res.status(201).json(pedido);
    } catch (err) {
      if (err instanceof PedidoInvalido || err instanceof ItemInexistente) {
        return res.status(400).json({error: err.message});
      }
      if (err instanceof StockInsuficienteError) {
        return res.status(409).json({error: err.message});
      }
      return res.status(500).json({error: err.message});
    }
  }

  async getPedidosUsuario(req, res) {
    try {
      const userId = req.user.id;
      const pedidos = await this.pedidoService.listarPedidosDeUnUsuario(userId);
      const pedidosDTO = pedidos.map(PedidoREST);
      return res.status(200).json(pedidosDTO);
    } catch (err) {
      if (err instanceof PedidoInvalido) {
        return res.status(400).json({error: err.message});
      }
      return res.status(500).json({error: err.message});
    }
  }

  async cancelarPedido(req, res) {
    try {
      const {id} = req.params;
      const pedido = await this.pedidoService.cancelarPedido(id);
      return res.status(200).json({
        mensaje: "Pedido cancelado exitosamente",
        pedido: PedidoREST(pedido)
      });
    } catch (err) {
      if (err instanceof PedidoInexistente) {
        return res.status(404).json({error: err.message});
      }
      return res.status(500).json({error: err.message});
    }
  }

  async listarPedidosDeUnUsuario(req, res) {
    try {
      const {id} = req.params;
      const pedidos = await this.pedidoService.listarPedidosDeUnUsuario(id);
      return res.status(200).json(pedidos.map(PedidoREST));
    } catch (err) {
      if (err instanceof UsuarioInexistente) {
        return res.status(404).json({error: err.message});
      }
      return res.status(500).json({error: err.message});
    }
  }

  async marcarComoEnviado(req, res) {
    try {
      const {id} = req.params;
      const pedido = await this.pedidoService.marcarComoEnviado(id);
      return res.status(200).json({
        mensaje: "Pedido marcado como enviado exitosamente",
        pedido: PedidoREST(pedido)
      });
    } catch (err) {
      if (err instanceof PedidoInexistente) {
        return res.status(404).json({error: err.message});
      }
      return res.status(500).json({error: err.message});
    }
  }

  async modificarCantidadItem(req, res) {
    try {
      const {id, itemId} = req.params;
      const {nuevaCantidad} = req.body;
      const pedido = await this.pedidoService.modificarCantidadItem(id, itemId, parseInt(nuevaCantidad));
      return res.status(200).json({
        mensaje: "Cantidad del ítem modificada exitosamente",
        pedido: PedidoREST(pedido)
      });
    } catch (err) {
      if (err instanceof PedidoInexistente || err instanceof ItemInexistente) {
        return res.status(404).json({error: err.message});
      }
      if (err instanceof StockInsuficienteError || err instanceof CantidadMenorIgualACeroError) {
        return res.status(400).json({error: err.message});
      }
      return res.status(500).json({error: err.message});
    }
  }

  async confirmarPedido(req, res) {
    try {
      const {id} = req.params;
      const pedido = await this.pedidoService.confirmPedido(id);
      return res.status(200).json({
        mensaje: "Pedido confirmado exitosamente",
        pedido: PedidoREST(pedido)
      });
    } catch (err) {
      if (err instanceof PedidoInexistente) {
        return res.status(404).json({error: err.message});
      }
      return res.status(500).json({error: err.message});
    }
  }
}