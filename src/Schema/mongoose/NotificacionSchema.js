import mongoose from "mongoose";

export const NotificacionSchema = new mongoose.Schema({
  usuarioDestino: {type: mongoose.Schema.Types.ObjectId, ref: "Usuario", required: true},
  mensaje: {type: String, required: true},
  fechaAlta: {type: Date, default: Date.now},
  leida: {type: Boolean, default: false},
  fechaLeida: {type: Date, default: null}
});

export const NotificacionModel = mongoose.model("Notificaciones", NotificacionSchema);