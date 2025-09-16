export class ProductoInvalido extends Error {
    constructor(mensaje) {
        super(`Producto Invalido: ${mensaje}`);
    }
}