export const CarritoREST = (carrito) => {
  return {
    id: carrito._id,
    productos: carrito.items.map(p => ({
      id: p.producto._id,
      nombre: p.producto.nombre,
      precio: p.producto.precio,
      cantidad: p.cantidad,
    })),
    total: carrito.items.reduce((acc, p) => acc + (p.producto.precio * p.cantidad), 0),
  }
}