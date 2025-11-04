import mongoose from "mongoose";
import {TipoUsuario} from "../../Domain/TipoUsuario.js";
import {Usuario} from "../../Domain/Usuario.js";

export const UsuarioSchema = new mongoose.Schema({
  nombre: {
    type: String,
    required: true
  },
  email: {
    type: String,
    required: true,
    unique: true
  },
  telefono: {
    type: String,
    required: true,
  },
  tipo: {
    type: String,
    required: true,
    enum: Object.values(TipoUsuario)
  },
  fechaRegistro: {
    type: Date,
    default: Date.now
  },
  password: {
    type: String,
    required: true
  },
});

UsuarioSchema.loadClass(Usuario);

export const UsuarioModel = mongoose.model("Usuario", UsuarioSchema);