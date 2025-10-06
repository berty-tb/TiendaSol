// src/Domain/FactoryProducto.js
import {Producto} from "../Producto.js";

export class FactoryProducto {

    static crearBorrador({
                             vendedor,
                             titulo,
                             descripcion,
                             categorias,
                             precio,
                             moneda,
                             stock,
                             fotos = []
                         }) {
        const producto = new Producto(
            vendedor,
            titulo,
            descripcion,
            categorias,
            precio,
            moneda,
            stock,
            fotos
        );
        producto.activo = false;
        return producto;
    }

    static crearPublicado({
                              vendedor,
                              titulo,
                              descripcion,
                              categorias,
                              precio,
                              moneda,
                              stock,
                              fotos = []
                          }) {
        if (stock <= 0) {
            throw new Error("No se puede publicar un producto sin stock disponible"); //Validar en el service?
        }

        // Se podrian tambien validar en un futuro los campos de foto y categoria
        //para no subir productos basura

        const producto = new Producto(
            vendedor,
            titulo,
            descripcion,
            categorias,
            precio,
            moneda,
            stock,
            fotos
        );
        producto.activo = true;
        return producto;
    }
}
