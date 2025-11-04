import {ProductoInvalido} from "../Excepciones/ProductoExceptions.js";
import _ from "lodash";
import {Moneda} from "./Moneda.js";

export class Producto {
    constructor(vendedor, titulo, descripcion, categorias, precio, moneda, stock, fotos, activo) {
        Producto.validarParametros(vendedor, titulo, descripcion, categorias, precio, moneda, stock, fotos, activo)
        this.vendedor = vendedor;
        this.titulo = titulo;
        this.descripcion = descripcion;
        this.categorias = categorias || [];
        this.precio = precio;
        this.moneda = moneda;
        this.stock = stock;
        this.fotos = fotos || [];
        this.activo = activo;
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

    reducirStock(cantidad) {
        if (cantidad > this.stock) {
            throw new Error('No hay suficiente stock');
        }
        this.stock -= cantidad;
    }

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

    puedePublicarse() {
        return this.stock > 0;
    }

    publicar() {
        if (!this.puedePublicarse()) {
            throw new Error("No se puede publicar un producto sin stock disponible");
        }
        this.activo = true;
    }

    despublicar() {
        this.activo = false;
    }
}