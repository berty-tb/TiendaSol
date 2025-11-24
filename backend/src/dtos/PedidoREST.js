import {DireccionCortaREST} from "./DireccionREST.js";

export const PedidoREST = (pedido) => {
  const primerItem = pedido.items && pedido.items.length ? pedido.items[0] : null;
  const vendedor = primerItem && primerItem.producto && primerItem.producto.vendedor
    ? {
      id: (primerItem.producto.vendedor._id ?? primerItem.producto.vendedor.id ?? primerItem.producto.vendedor).toString(),
      nombre: primerItem.producto.vendedor.nombre || primerItem.producto.vendedor.name || null
    }
    : null;

  return {
    id: (pedido._id ?? pedido.id).toString(),
    comprador: {
      id: pedido.comprador._id.toString(),
      nombre: pedido.comprador.nombre,
      email: pedido.comprador.email,
      telefono: pedido.comprador.telefono
    },
    vendedor,
    items: pedido.items.map(i => ({
      producto: i.producto?.titulo || i.producto?.title || i.producto?.nombre || (i.producto && i.producto._id) || i.producto,
      cantidad: i.cantidad,
      precioUnitario: i.precioUnitario,
      subtotal: i.subtotal && typeof i.subtotal === 'function' ? i.subtotal() : (i.subtotal ?? (i.precioUnitario * i.cantidad))
    })),
    moneda: pedido.moneda,
    direccionEntrega: DireccionCortaREST(pedido.direccionEntrega),
    fechaCreacion: pedido.fechaCreacion,
    total: (typeof pedido.calcularTotal === 'function') ? pedido.calcularTotal() : (pedido.total ?? pedido.precioTotal),
    estado: pedido.estado,
  }
};