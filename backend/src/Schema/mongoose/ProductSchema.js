import mongoose from "mongoose";
import {Moneda} from "../../Domain/Moneda.js";
import {CategoriaSchema} from "./CategoriaSchema.js";

const {Schema, model, Types} = mongoose;

export const ProductoSchema = new Schema({
  vendedor: {
    type: Types.ObjectId,
    ref: "Usuario",
    required: true,
    index: true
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
    required: true,
    min: 0
  },
  moneda: {
    type: String,
    required: true,
    enum: Object.values(Moneda)
  },
  stock: {
    type: Number,
    required: true,
    min: 0
  },
  // “más vendido”
  soldCount: {
    type: Number,
    default: 0,
    min: 0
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
  }//usar TIMESTAMPS
});

// =========================
//        ÍNDICES
// =========================

// 1) Compuestos
ProductoSchema.index({vendedor: 1, activo: 1, titulo: 1});
ProductoSchema.index({vendedor: 1, activo: 1, descripcion: 1});
ProductoSchema.index({vendedor: 1, activo: 1, "categorias.nombre": 1});

ProductoSchema.index({vendedor: 1, precio: 1});
ProductoSchema.index({vendedor: 1, soldCount: -1});
ProductoSchema.index({vendedor: 1, activo: 1});

ProductoSchema.index(
    {
      nombre: "text",
      descripcion: "text",
      categoria: "text"
    },
    {
      weights: {
        nombre: 10,
        categoria: 5,
        descripcion: 1
      },
      name: "TextIndex"
    }
);

export const ProductoModel = model("Producto", ProductoSchema);
