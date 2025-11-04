import mongoose from "mongoose";
import {DireccionEntrega} from "../../Domain/DireccionEntrega.js";

export const DireccionSchema = new mongoose.Schema({
  calle: {
    type: String,
    required: true
  },
  altura: {
    type: Number,
    required: true
  },
  piso: {
    type: String
  },
  departamento: {
    type: String
  },
  codigoPostal: {
    type: String,
    required: true
  },
  ciudad: {
    type: String,
    required: true
  },
  provincia: {
    type: String,
    required: true
  },
  pais: {
    type: String,
    required: true
  },
  lat: {
    type: Number
  },
  lon: {
    type: Number
  },
  usuario: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Usuario",
    required: true
  }
});

DireccionSchema.loadClass(DireccionEntrega);

export const DireccionModel = mongoose.model("Direcciones", DireccionSchema);