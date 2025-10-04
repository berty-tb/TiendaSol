export class CredencialesInvalidas extends Error {
  constructor(message) {
    super(`Error durante el login: ${message}`);
  }
}