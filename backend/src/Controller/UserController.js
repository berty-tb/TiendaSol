import {UsuarioInvalido} from "../Excepciones/UsuarioExceptions.js";
import {UsuarioSchema} from "../Schema/zod/UsuarioSchema.js";
import {UserREST} from "../dtos/UserREST.js";
import {CredencialesInvalidas} from "../Excepciones/LogginExceptions.js";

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
      const user = await this.userService.register(userParsed.data);
      res.status(201).json(user);

    } catch (err) {
      if (err instanceof UsuarioInvalido) {
        return res.status(400).json({error: err.message});
      }
      return res.status(500).json({error: err.message});
    }
  }

  async loginUsuario(req, res) {
    try {
      const {email, password} = req.body;
      if (!email || !password) {
        return res.status(400).json({error: "Faltan credenciales"});
      }

      const {token, user} = await this.userService.login(email, password);
      const userDTO = UserREST(user);

      res.cookie("token", token, {
        httpOnly: false,
        secure: process.env.NODE_ENV === "production",
        sameSite: "strict",
      });

      return res.status(200).json({user: userDTO, token});
    } catch (err) {
      if (err instanceof UsuarioInvalido) {
        return res.status(400).json({error: err.message});
      }
      if (err instanceof CredencialesInvalidas) {
        return res.status(401).json({error: err.message});
      }
      return res.status(500).json({error: err.message});
    }
  }

  async listarUsuarios(req, res) {
    try {
      const usuarios = await this.userService.listUsers();
      const usuariosDTO = usuarios.map(UserREST);
      return res.status(200).json(usuariosDTO);
    } catch (err) {
      if (err instanceof UsuarioInvalido) {
        return res.status(400).json({error: err.message});
      }
      return res.status(500).json({error: err.message});
    }
  }
}
