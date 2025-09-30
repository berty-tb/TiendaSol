import mongoose from "mongoose";
import {Moneda} from "../Domain/Moneda.js";
import {CategoriaSchema} from "./CategoriaSchema.js";

export const ProductoSchema = new mongoose.Schema({
  vendedor: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Usuario",
    required: true
  },
  titulo: {
    type: String,
    required: true
  },
  descripcion: {
    type: String,
    required: true
  },
  categorias: {
    type: [CategoriaSchema],
    default: []
  },
  precio: {
    type: Number,
    required: true, min: 0
  },
  moneda: {
    type: String,
    required: true, enum: Object.values(Moneda)
  },
  stock: {
    type: Number,
    required: true, min: 0
  },
  fotos: {
    type: [String],
    default: []
  },
  activo: {
    type: Boolean,
    default: true
  },
  fechaCreacion: {
    type: Date,
    default: Date.now
  }
});

export const ProductoModel = mongoose.model("Producto", ProductoSchema);
