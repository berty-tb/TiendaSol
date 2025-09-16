const PedidoDTO = (pedido) => {
  return{
    comprador: pedido.comprador,
    total: pedido.calcularTotal(),
    items: pedido.items,
  }
};