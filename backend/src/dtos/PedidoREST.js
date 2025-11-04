import {DireccionCortaREST} from "./DireccionREST.js";

export const PedidoREST = (pedido) => {
  return {
    id: pedido.id,
    comprador: pedido.comprador,
    items: pedido.items.map(i => ({
      producto: i.producto.titulo,
      cantidad: i.cantidad,
      precioUnitario: i.precioUnitario,
      subtotal: i.subtotal(),
    })),
    moneda: pedido.moneda,
    direccionEntrega: DireccionCortaREST(pedido.direccionEntrega),
    fechaCreacion: pedido.fechaCreacion,
    total: pedido.calcularTotal(),
    estado: pedido.estado,
  }
};