import {UsuarioInexistente} from "../Excepciones/UsuarioExceptions.js";

export class UserRepository {
  constructor(db) {
    this._db = db || [];
  }

  getUserById(id) {
    const user = this._db.find(user => user.id === id);
    if (!user) {
      throw new UsuarioInexistente(id);
    }
    return user;
  }
}