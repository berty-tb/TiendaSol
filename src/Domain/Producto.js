export class Producto {
    constructor(vendedor, titulo, descripcion, categorias, precio, moneda, stock, fotos) {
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

    estaDisponible(cantidad) {
        return cantidad <= this.stock
    }

    reducirStock(cantidad) {
        if (cantidad > this.stock) throw new Error('No hay suficiente stock');
        this.stock -= cantidad;
    }

    aumentarStock(cantidad) {
        this.stock += cantidad;
    }

}