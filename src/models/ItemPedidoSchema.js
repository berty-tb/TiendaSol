import mongoose from "mongoose";
import {ItemPedido} from "../Domain/ItemPedido.js";

export const ItemPedidoSchema = new mongoose.Schema({
  nombre: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Producto",
    required: true
  },
  cantidad: {
    type: Number,
    required: true,
    min: 1
  },
  precioUnitario: {
    type: Number,
    required: true,
    min: 0
  }
}, {_id: false});

ItemPedidoSchema.loadClass(ItemPedido);