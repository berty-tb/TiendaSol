export const ProductoREST = (producto) => {
  return {
    id: producto._id,
    vendedor: producto.vendedor,
    titulo: producto.titulo,
    descripcion: producto.descripcion,
    categorias: producto.categorias.map(categoria => (categoria.nombre)),
    precio: producto.precio,
    moneda: producto.moneda,
    stock: producto.stock,
  };
}