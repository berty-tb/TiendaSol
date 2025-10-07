import {ProductoInvalido} from "../Excepciones/ProductoExceptions.js";
import _ from "lodash";
import { Moneda } from "./Moneda.js";

export class Producto {
  constructor(vendedor, titulo, descripcion, categorias, precio, moneda, stock, fotos) {
    Producto.validarParametros(vendedor, titulo, descripcion, categorias, precio, moneda, stock, fotos)
    this.vendedor = vendedor;
    this.titulo = titulo;
    this.descripcion = descripcion;
    this.categorias = categorias || [];
    this.precio = precio;
    this.moneda = moneda;
    this.stock = stock;
    this.fotos = fotos || [];
    this.activo = false;
  }

  static validarParametros(vendedor, titulo, descripcion, categorias, precio, moneda, stock) {
    const campos = [vendedor, titulo, descripcion, categorias, precio, moneda, stock];

    if (campos.some(_.isNil)) {
      throw new ProductoInvalido(
          `vendedor: ${vendedor}, título: ${titulo}, descripción: ${descripcion}, categorías: 
           ${categorias}, precio: ${precio}, moneda: ${moneda}, stock: ${stock}`
      );
    }
  }

  estaDisponible(cantidad) {
    return cantidad <= this.stock && this.activo;
  }

  //Son necesarias?
  reducirStock(cantidad) {
    if (cantidad > this.stock) {
      throw new Error('No hay suficiente stock');
    }
    this.stock -= cantidad;
  }

    //Son necesarias?
    aumentarStock(cantidad) {
    if (cantidad <= 0) throw new Error('Cantidad inválida');
    this.stock += cantidad;
  }

  getTitulo() {
    return this.titulo;
  }

  getVendedor() {
    return this.vendedor;
  }
}