import mongoose from "mongoose";

const itemSchema = new mongoose.Schema(
    {
      producto: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Producto",
        required: true,
      },
      cantidad: {
        type: Number,
        required: true,
      },
    },
    {_id: false} // 👈 Desactiva el _id en los items
);

const carritoSchema = new mongoose.Schema({
  comprador: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Usuario",
    required: true,
  },
  items: [itemSchema],
  creadoEn: {
    type: Date,
    default: Date.now,
  },
  actualizadoEn: {
    type: Date,
    default: Date.now,
  },
});

export const CarritoModel = mongoose.model("Carrito", carritoSchema);
