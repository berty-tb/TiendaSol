import {CambioEstadoPedido} from "./CambioEstadoPedido.js";
import {EstadosPedido} from "./EstadoPedido.js";
import {EstadoInvalidoError, PedidoInvalido} from "../Excepciones/PedidoExceptions.js";
import {FactoryNotificacion} from "./FactoryNotificacion.js";
import {NotificacionRepo} from "../Repositories/NotificacionRepo.js";


const notifRepo = new NotificacionRepo();

//guarda notificaciones en best-effort
function saveNotifs(notifs) {
    try {
        if (!notifs) return;
        const arr = Array.isArray(notifs) ? notifs : [notifs];
        if (arr.length === 0) return;
        notifRepo.saveMany(arr);
    } catch (e) {
    }
}

export class Pedido {
    constructor(comprador, items = [], moneda, direccionEntrega) {
        Pedido.validarParametros(comprador, items, moneda, direccionEntrega);

        this.comprador = comprador;
        this.items = items;
        this.moneda = moneda;
        this.direccionEntrega = direccionEntrega;
        this.estado = EstadosPedido.PENDIENTE;
        this.fechaCreacion = new Date();
        this.historialEstado = [];

        saveNotifs(FactoryNotificacion.crearSegunPedido(this));
    }

    static validarParametros(comprador, items, moneda, direccionEntrega) {
        if ([comprador, moneda, direccionEntrega].some(v => !v)) {
            throw new PedidoInvalido(
                `El Pedido necesita comprador, moneda y direccionDeEntrega; se recibió comprador: ${comprador}, moneda: ${moneda}, direccion: ${direccionEntrega}`
            );
        }
        if (!Array.isArray(items) || items.length === 0) {
            throw new PedidoInvalido("El Pedido debe tener al menos un ítem.");
        }
    }

    calcularTotal() {
        return this.items.reduce((total, item) => total + item.subtotal(), 0);
    }

    actualizarEstado(nuevoEstado, usuario, motivo) {
        if (!Object.values(EstadosPedido).includes(nuevoEstado)) {
            throw new EstadoInvalidoError(`Estado ${nuevoEstado} no es válido`);
        }

        this.estado = nuevoEstado;

        const cambioEstado = new CambioEstadoPedido(this, nuevoEstado, usuario, motivo);
        this.historialEstado.push(cambioEstado);

        // Notificaciones por eventos de estado (ENVIADO / CANCELADO)
        if (nuevoEstado === EstadosPedido.ENVIADO || nuevoEstado === EstadosPedido.CANCELADO) {
            saveNotifs(FactoryNotificacion.crearSegunPedido(this));
        }
    }

    validarStock() {
        return this.items.every(item => item.estaDisponible());
    }
}