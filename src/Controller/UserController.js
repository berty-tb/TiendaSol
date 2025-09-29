import {UsuarioInvalido} from "../Excepciones/UsuarioExceptions.js";
import {UsuarioSchema} from "../Schema/UsuarioSchema.js";
import {UserREST} from "../dtos/UserREST.js";

export class UserController {
  constructor(userService) {
    this.userService = userService;
  }

  async crearUsuario(req, res) {
    try {
      const body = req.body;
      const userParsed = UsuarioSchema.safeParse(body);

      if (!userParsed.success) {
        return res.status(400).json(userParsed.error.issues);
      }

      const usuario = await this.userService.createUser(
          userParsed.data.nombre,
          userParsed.data.email,
          userParsed.data.telefono,
          userParsed.data.tipo
      );

      return res.status(201);
    } catch (err) {
      if (err instanceof UsuarioInvalido) {
        return res.status(400).json({error: err.message});
      } else {
        return res.status(500).json({error: err.message});
      }
    }
  }

  async listarUsuarios(req, res) {
    try {
      const usuarios = await this.userService.listUsers();
      const usuariosDTO = usuarios.map(UserREST);
      return res.status(200).json(usuariosDTO);
    } catch (err) {
      return res.status(500).json({error: err.message});
    }
  }
}
