//OUTPUT DTO SINGLE
export const ProductoREST = (producto) => ({
    id: producto._id?.toString?.() ?? producto.id,
    vendedor: producto.vendedor?.toString?.() ?? producto.vendedor,
    titulo: producto.titulo,
    descripcion: producto.descripcion,
    categorias: Array.isArray(producto.categorias)
        ? producto.categorias.map(c => c?.nombre).filter(Boolean)
        : [],
    precio: producto.precio,
    moneda: producto.moneda,
    stock: producto.stock,
    activo: producto.activo,
    soldCount: producto.soldCount,
});

//OUTPUT DTO PAGE
export const ProductosPageREST = (page) => ({
    items: Array.isArray(page.items) ? page.items.map(ProductoREST) : [],
    total: page.total,
    page: page.page,
    size: page.size,
    totalPages: page.totalPages,
    hasNext: page.hasNext,
    hasPrev: page.hasPrev,
    nextPage: page.nextPage,
    prevPage: page.prevPage,
});

//En definitiva, el service de productos siempre devolverá
//Paginas de productos o productos individuales
