import {DireccionInvalida} from "../Excepciones/DireccionExpections.js";
import _ from "lodash";

export class DireccionEntrega {
  constructor(calle, altura, piso, departamento, codigoPostal, ciudad, provincia, pais, latitud, longitud, usuario) {
    DireccionEntrega.#validarParametros(calle, altura, piso, departamento, codigoPostal, ciudad, provincia, pais, latitud, longitud, usuario)
    this.calle = calle;
    this.altura = altura;
    this.piso = piso;
    this.departamento = departamento;
    this.codigoPostal = codigoPostal;
    this.ciudad = ciudad;
    this.provincia = provincia;
    this.pais = pais;
    this.lat = latitud;
    this.lon = longitud;
    this.usuario = usuario;
  }

  static #validarParametros(calle, altura, piso, departamento, codigoPostal, ciudad, provincia, pais, latitud, longitud, usuario) {
    const campos = [calle, altura, piso, departamento, codigoPostal, ciudad, provincia, pais, latitud, longitud, usuario];
    if (campos.some(_.isNil)) {
      throw new DireccionInvalida(
          `La Dirección necesita -> calle, altura, piso, departamento, código postal, ciudad, provincia, país, latitud, longitud y usuario.
        Se recibió -> calle: ${calle}, altura: ${altura}, piso: ${piso}, departamento: ${departamento}, código postal: ${codigoPostal}, ciudad: ${ciudad}, provincia: ${provincia}, país: ${pais}, latitud: ${latitud}, longitud: ${longitud}, usuario: ${usuario}`
      );
    }
  }

  getDireccionCompleta() {
    return `${this.calle} ${this.altura}, Piso: ${this.piso}, Depto: ${this.departamento}, ${this.ciudad}, ${this.provincia}, ${this.pais}, CP: ${this.codigoPostal}`;
  }
}