import {ItemPedidoInvalido} from "../Excepciones/ItemPedidoExceptions.js";
import _ from "lodash";

export class ItemPedido {
  constructor(producto, cantidad, precioUnitario) {
    ItemPedido.#validarParametros(producto, cantidad, precioUnitario)
    this.producto = producto;
    this.cantidad = cantidad;
    this.precioUnitario = precioUnitario;
  }

  static #validarParametros(producto, cantidad, precioUnitario) {
    if (_.isNil(producto) || _.isNil(cantidad) || _.isNil(precioUnitario)) {
      throw new ItemPedidoInvalido(
          `El ItemPedido necesita -> producto, cantidad y precio unitario.
       Se recibió -> producto: ${producto}, cantidad: ${cantidad}, precio unitario: ${precioUnitario}`
      );
    }
  }

  subtotal() {
    return this.cantidad * this.precioUnitario;
  }

  estaDisponible() {
    return this.producto.estaDisponible(this.cantidad)
  }

  getProducto() {
    return this.producto;
  }

  getCantidad() {
    return this.cantidad;
  }
}