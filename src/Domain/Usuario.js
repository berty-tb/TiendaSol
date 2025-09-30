import {UsuarioInvalido} from "../Excepciones/UsuarioExceptions.js";

export class Usuario {
  constructor(nombre, email, telefono, tipo) {
    Usuario.validarParametros(nombre, email, telefono, tipo)
    this.nombre = nombre;
    this.email = email;
    this.telefono = telefono;
    this.tipo = tipo;
    this.fechaAlta = new Date();
  }

  static validarParametros(nombre, email, telefono, tipo) {
    if ([nombre, email, telefono, tipo].some(v => !v)) {
      throw new UsuarioInvalido(
          `El Usuario necesita -> nombre, email, teléfono y tipo.
        Se recibió -> nombre: ${nombre}, email: ${email}, teléfono: ${telefono}, tipo: ${tipo}`
      );
    }
  }

  getNombre() {
    return this.nombre;
  }
}