import {CambioEstadoPedido} from "./CambioEstadoPedido.js";
import {EstadosPedido} from "./EstadoPedido.js";

export class Pedido {
    constructor(comprador, items, moneda, direccionEntrega) {
        this.comprador = comprador;
        this.items = items || [];
        this.moneda = moneda;
        this.direccionEntrega = direccionEntrega;
        this.estado = 'PENDIENTE';
        this.fechaCreacion = new Date();
        this.historialEstado = [];
    }

    calcularTotal() {
        return this.items.reduce((total, item) => total + item.subtotal(), 0);
    }

    actualizarEstado(nuevoEstado, usuario, motivo) {
        if (!Object.values(EstadosPedido).includes(nuevoEstado)) {
            throw new Error(`Estado ${nuevoEstado} no es válido`);
        }

        this.estado = nuevoEstado;
        const cambioEstado = new CambioEstadoPedido(this, nuevoEstado, usuario, motivo);
        this.historialEstado.push(cambioEstado);
    }

    validarStock() {
        return this.items.every(item => item.estaDisponible());
    }
}