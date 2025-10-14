import mongoose from 'mongoose';
import {Moneda} from "../../Domain/Moneda.js";
import {ItemPedidoSchema} from "./ItemPedidoSchema.js";
import {EstadosPedido} from "../../Domain/EstadoPedido.js";
import {Pedido} from "../../Domain/Pedido.js";

export const PedidoSchema = new mongoose.Schema({
  comprador: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Usuario",
    required: true
  },
  moneda: {
    type: String,
    required: true,
    enum: Object.values(Moneda)
  },
  direccionEntrega: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Direcciones",
    required: true
  },
  items: {
    type: [ItemPedidoSchema],
    required: true
  },
  estado: {
    type: String,
    required: true,
    enum: Object.values(EstadosPedido),
    default: EstadosPedido.PENDIENTE
  },
  fechaCreacion: {
    type: Date,
    default: Date.now
  },
  historialEstado: {
    type: [{type: String, enum: Object.values(EstadosPedido)}],
    default: []
  }
});

PedidoSchema.loadClass(Pedido);

export const PedidoModel = mongoose.model("Pedido", PedidoSchema);
