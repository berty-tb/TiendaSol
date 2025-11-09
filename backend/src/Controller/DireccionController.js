import {DireccionEntregaSchema} from "../Schema/zod/DireccionEntregaSchema.js";
import {DireccionInvalida} from "../Excepciones/DireccionExpections.js";
import {DireccionREST} from "../dtos/DireccionREST.js";
import {UsuarioInexistente} from "../Excepciones/UsuarioExceptions.js";

export class DireccionController {
  constructor(direccionService) {
    this.direccionService = direccionService;
  }

  async crearDireccion(req, res) {
    try {
      const body = req.body;

      const userId = req.params.id;

      const direccionCompleta = { ...body, usuario: userId };

      const direccionParsed = DireccionEntregaSchema.safeParse(direccionCompleta);

      if (direccionParsed.error) {
        return res.status(400).json(direccionParsed.error.issues);
      }
      const direccion = await this.direccionService.createDireccion(direccionParsed.data);
      res.status(201).json(direccion);
    } catch (err) {
      if (err instanceof DireccionInvalida || err instanceof UsuarioInexistente) {
        return res.status(400).json({error: err.message});
      }
      return res.status(500).json({error: err.message});
    }
  }

  async listarDirecciones(req, res) {
    try {
      const direcciones = await this.direccionService.listDirecciones();
      const direccionesDTO = direcciones.map(DireccionREST);
      return res.status(200).json(direccionesDTO);
    } catch (err) {
      if (err instanceof DireccionInvalida) {
        return res.status(400).json({error: err.message});
      }
      return res.status(500).json({error: err.message});
    }
  }

  async listarDireccionesDeUnUsuario(req, res) {
    try {
      const user = req.params.id;
      const direcciones = await this.direccionService.listDireccionesDeUnUsuario(user);
      const direccionesREST = direcciones.map(DireccionREST);
      return res.status(200).json(direccionesREST);
    }
    catch (err) {
      if (err instanceof DireccionInvalida){
        return res.status(400).json({error: err.message});
      }
      return res.status(500).json({error: err.message});
    }
  }
}