export const NotificacionREST = (notificacion) => {
  return {
    id: notificacion._id,
    usuarioDestino: notificacion.usuarioDestino.nombre,
    mensaje: notificacion.mensaje,
    fechaAlta: notificacion.fechaAlta,
    leida: notificacion.leida,
    fechaLeida: notificacion.fechaLeida,
  }
}