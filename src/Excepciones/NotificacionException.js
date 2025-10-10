export class NotificacionInvalida extends Error {
  constructor(mensaje) {
    super(`Notificacion Invalida: ${mensaje}`);
  }
}

export class NotificacionInexistente extends Error {
  constructor(id) {
    super(`Notificacion Inexistente con id ${id}`);
  }
}

export class NotificacionLeida extends Error {
  constructor(id) {
    super(`La notificacion ${id}, ya esta leida`);
  }
}