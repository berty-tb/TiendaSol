import {UsuarioInvalido} from "../Excepciones/UsuarioExceptions.js";
import {UsuarioSchema} from "../Schema/UsuarioSchema.js";

export class UserController {
  constructor(userService) {
    this.userService = userService;
  }

  crearUsuario(req, res) {
    try {
      const body = req.body;
      const userParsed = UsuarioSchema.safeParse(body);

      if (userParsed.error) {
        return res.status(204).json(userParsed.error.issues);
      }

      const usuario = this.userService.crearUsuario(userParsed.data.nombre, userParsed.data.email, userParsed.data.telefono, userParsed.data.tipo);

      res.status(201).json(usuario);
    } catch (err) {
      if (err instanceof UsuarioInvalido) {
        return res.status(400).json({error: err})
      } else {
        return res.status(500).json({error: err.message})
      }
    }
  }
}