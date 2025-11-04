import {UsuarioInexistente} from "../Excepciones/UsuarioExceptions.js";
import {ProductoInexistente} from "../Excepciones/ProductoExceptions.js";
import {DireccionInexistente} from "../Excepciones/DireccionExpections.js";
import {CarritoInexistente} from "../Excepciones/CarritoInexistente.js";
import {CarritoREST} from "../dtos/CarritoREST.js";
import {PedidoREST} from "../dtos/PedidoREST.js";

export class CarritoController {
  constructor(carritoService) {
    this.carritoService = carritoService;
  }

  async obtenerCarrito(req, res) {
    try {
      const {idUsuario} = req.params;
      const carrito = await this.carritoService.getCarritoUsuario(idUsuario);
      res.status(200).json(CarritoREST(carrito));
    } catch (err) {
      if (err instanceof CarritoInexistente) {
        return res.status(404).json({error: err.message});
      }
      if( err instanceof UsuarioInexistente) {
        return res.status(400).json({error: err.message});
      }
      res.status(500).json({error: err.message});
    }
  }

  async agregarProducto(req, res) {
    try {
      const {idUsuario} = req.params;
      const {producto, cantidad} = req.body;
      const carrito = await this.carritoService.agregarProducto(idUsuario, producto, cantidad);
      res.status(200).json(CarritoREST(carrito));
    } catch (err) {
      if (err instanceof CarritoInexistente) {
        return res.status(404).json({error: err.message});
      }
      if(err instanceof UsuarioInexistente || err instanceof ProductoInexistente) {
        return res.status(400).json({error: err.message});
      }
      res.status(500).json({error: err.message});
    }
  }

  async confirmarCarrito(req, res) {
    try {
      const {idUsuario} = req.params;
      const {direccionEntrega} = req.body;
      const pedidos = await this.carritoService.confirmarCarrito(idUsuario, direccionEntrega);
      res.status(201).json({mensaje: "Pedidos generados", pedidos: pedidos.map(PedidoREST)});
    } catch (err) {
      if (err instanceof UsuarioInexistente || err instanceof DireccionInexistente) {
        return res.status(400).json({error: err.message});
      }
      res.status(500).json({error: err.message});
    }
  }
}