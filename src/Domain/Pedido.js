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
        // para evitar hacer este chequeo de si es o no un array que potencialmente
        // se podría repetir en otro lugar, sería más sencillo que la interfaz de lo que
        // puede devolver la FactoryNotificacion sea consistente, podrían devolver
        // siempre un array, incluso si tiene un solo elemento adentro
        const arr = Array.isArray(notifs) ? notifs : [notifs];
        // no es necesario que hagan esta validación, si agregan un array vacio
        // no se va a guardar nada
        if (arr.length === 0) return;
        notifRepo.saveMany(arr);
    } catch (e) {
        // si existe la posibilidad de que el try tire un error, al hacer un catch
        // vacio lo estan perdiendo, deberian dejar que burbujee para que eventualmente
        // lo maneje el frontend
    }
}

export class Pedido {
    // el valor default de items como lista vacia nunca se va a aplicar porque es para
    // parametros opcionales y al no estar al final de la firma no se puede saltear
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

    // por qué es un método estático? tranquilamente podría ser privado
    static validarParametros(comprador, items, moneda, direccionEntrega) {
        // están validando que los parámetros no sean undefined o null pero el codigo es
        // poco expresivo y ademas si alguno de los parametros fuera un booleano ya no
        // sirve este metodo de validar negando el parametro. Estaria bueno que directamente
        // chequeen si son null o undefined (pueden usar lodash o algo así c)
        if ([comprador, moneda, direccionEntrega].some(v => !v)) {
            throw new PedidoInvalido(
                `El Pedido necesita comprador, moneda y direccionDeEntrega; se recibió comprador: ${comprador}, moneda: ${moneda}, direccion: ${direccionEntrega}`
            );
        }
        // se podria abstraer length === 0 en un isEmpty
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