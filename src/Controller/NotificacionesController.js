import {NotificacionInexistente, NotificacionLeida} from "../Excepciones/NotificacionException.js";
import {NotificacionREST} from "../dtos/NotificacionREST.js"
import {UsuarioInexistente} from "../Excepciones/UsuarioExceptions.js";

export class NotificacionController {

  constructor(notificacionService) {
    this.notificacionService = notificacionService
  }

  async listarNotificaciones(req, res) {
    try {
      const {id} = req.params;
      const {estado} = req.query;

      const validEstados = ["leidas", "no_leidas", "todas"];
      if (estado && !validEstados.includes(estado)) {
        return res.status(400).json({error: "Parámetro 'estado' inválido"});
      }

      const notificaciones = await this.notificacionService.listNotifications(id, estado);
      return res.status(200).json(notificaciones.map(NotificacionREST));
    } catch (err) {
      if (err instanceof UsuarioInexistente) {
        return res.status(404).json({error: err.message});
      }
      return res.status(500).json({error: err.message});
    }
  }

  async leerNotificacion(req, res) {
    try {
      const {id} = req.params;
      await this.notificacionService.marcarNotificacionComoLeida(id);
      return res.status(200).end();
    } catch (err) {
      if (err instanceof NotificacionInexistente) {
        return res.status(404).json({error: err.message});
      }
      if (err instanceof NotificacionLeida) {
        return res.status(400).json({error: err.message});
      }
      return res.status(500).json({error: err.message});
    }
  }
}