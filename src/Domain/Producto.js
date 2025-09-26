//import { ProductoInvalido } from "../Excepciones/ProductoExceptions"
import {ProductoInvalido} from "../Excepciones/ProductoExceptions.js"; // correccion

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
        this.activo = true;
    }

    // mismo comentario que validarParametros en Pedido
    static validarParametros(vendedor, titulo, descripcion, categorias, precio, moneda, stock, fotos) {
        if ([vendedor, titulo, descripcion, categorias, precio, moneda, stock, fotos].some(v => !v)) {
            throw new ProductoInvalido(
                `El Producto necesita vendedor, título, descripción, categorías, precio, moneda, stock y fotos. 
       Se recibió -> vendedor: ${vendedor}, título: ${titulo}, descripción: ${descripcion}, categorías: ${categorias}, precio: ${precio}, moneda: ${moneda}, stock: ${stock}, fotos: ${fotos}`
            );
        }
    }

    // Además, podrían validar si está activo
    estaDisponible(cantidad) {
        return cantidad <= this.stock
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
}