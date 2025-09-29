import {DireccionInvalida} from "../Excepciones/DireccionExpections.js";

export class DireccionEntrega {
  constructor(calle, altura, piso, departamento, codigoPostal, ciudad, provincia, pais, latitud, longitud, usuario) {
    DireccionEntrega.validarParametros(calle, altura, piso, departamento, codigoPostal, ciudad, provincia, pais, latitud, longitud)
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

  static validarParametros(calle, altura, piso, departamento, codigoPostal, ciudad, provincia, pais, latitud, longitud) {
    if ([calle, altura, piso, departamento, codigoPostal, ciudad, provincia, pais, latitud, longitud].some(v => !v)) {
      throw new DireccionInvalida(
          `La Dirección necesita -> calle, altura, piso, departamento, código postal, ciudad, provincia, país, latitud y longitud.
        Se recibió -> calle: ${calle}, altura: ${altura}, piso: ${piso}, departamento: ${departamento}, código postal: ${codigoPostal}, ciudad: ${ciudad}, provincia: ${provincia}, país: ${pais}, latitud: ${latitud}, longitud: ${longitud}`
      );
    }
  }

  getDireccionCompleta() {
    return `${this.calle} ${this.altura}, Piso: ${this.piso}, Depto: ${this.departamento}, ${this.ciudad}, ${this.provincia}, ${this.pais}, CP: ${this.codigoPostal}`;
  }
}