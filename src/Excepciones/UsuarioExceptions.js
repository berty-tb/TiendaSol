export class UsuarioInvalido extends Error {
  constructor(mensaje) {
    super(`Usuario Invalido: ${mensaje}`);
  }
}

export class UsuarioInexistente extends Error {
  constructor(id) {
    super(`Usuario Inexistente con id ${id}`);
  }
}