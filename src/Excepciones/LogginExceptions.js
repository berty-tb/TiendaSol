export class CredencialesInvalidas extends Error {
  constructor(message) {
    super(message);
    this.name = `Error en el login: ${message}`;
  }
}