export const PedidoREST = (pedido) => {
  return {
    id: pedido.id,
    items: pedido.items.map(i => ({
      producto: i.producto,
      cantidad: i.cantidad,
      precioUnitario: i.precioUnitario,
      subtotal: i.subtotal(),
    })),
    moneda: pedido.moneda,
    direccionEntrega: pedido.direccionEntrega.getDireccionCompleta(),
    fechaCreacion: pedido.fechaCreacion,
    total: pedido.calcularTotal(),
  }
};