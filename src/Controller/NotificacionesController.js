import { NotificacionInexistente } from "../Excepciones/NotificacionException.js";
import { NotificacionSchema } from "../Schema/NotificacionSchema.js";
import { NotificacionREST } from "../dtos/NotificacionREST.js"

export class NotificacionController {

    constructor(notificacionService){
        this.notificacionService = notificacionService
    }

    async listarNotificacionesSinLeer(req, res){
        try {
          const {idUser} = req.params;
          const notificaciones = await this.notificacionService.listarNotificacionesSinLeer(idUser);
          return res.status(200).json(notificaciones.map(NotificacionREST));
        } catch (err) {
          if (err instanceof UsuarioInexistente) {
            return res.status(404).json({error: err.message});
          }
            return res.status(500).json({error: err.message});
        }
    }

    async listarNotificacionesLeidas(req, res){
        try {
          const {idUser} = req.params;
          const notificaciones = await this.notificacionService.listarNotificacionesleida(idUser);
          return res.status(200).json(notificaciones.map(NotificacionREST));
        } catch (err) {
          if (err instanceof UsuarioInexistente) {
            return res.status(404).json({error: err.message});
          }
          return res.status(500).json({error: err.message});
        }
    }

    async leerNotificacion(req, res){
      try {
        const {id} = req.params;
        await this.notificacionService.leerNotificacion(id);
        return res.status(200).end;
      } catch(err) {
        if (err instanceof NotificacionInexistente) {
            return res.status(404).json({error: err.message});
          }
          return res.status(500).json({error: err.message});
      } 
    }
}