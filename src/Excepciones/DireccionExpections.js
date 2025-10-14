export class DireccionInvalida extends Error {
  constructor(mensaje) {
    super(`Direccion Invalido: ${mensaje}`);
  }
}

export class DireccionInexistente extends Error {
  constructor(id) {
    super(`La direccion con id ${id} no existe.`);
  }
}