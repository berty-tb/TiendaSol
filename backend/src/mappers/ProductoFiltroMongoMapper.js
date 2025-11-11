const SORT_MAP = {
    price_asc:  { precio: 1, _id: 1 },
    price_desc: { precio: -1, _id: 1 },
    sold_desc:  { soldCount: -1, _id: 1 },
};

//p escapar caracteers especiales del regex
function escapeRegExp(string) {
    return string.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

export function mapToMongoCriteria(listadoProductoFiltro) {

    const filter = { activo: listadoProductoFiltro.isActivo() }; // Solo filtrar por productos activos

    // Filtrar por vendedor solo si está presente
    if (listadoProductoFiltro.getVendedorId()) {
        filter.vendedor = listadoProductoFiltro.getVendedorId();
    }

    // Filtros independientes
    if (listadoProductoFiltro.getTitulo()) {
        filter.titulo = { $regex: escapeRegExp(listadoProductoFiltro.getTitulo()), $options: 'i' }; // contiene, case-insensitive
    }
    if (listadoProductoFiltro.getDescripcion()) {
        filter.descripcion = { $regex: escapeRegExp(listadoProductoFiltro.getDescripcion()), $options: 'i' };
    }

    // Categoría por nombre dentro del array (case-insensitive)
    if (listadoProductoFiltro.getCategoria()) {
        filter['categorias.nombre'] = { $regex: `^${escapeRegExp(listadoProductoFiltro.getCategoria())}$`, $options: 'i' };
    }

    // if (listadoProductoFiltro.q) {
    //     filter.$or = [ //filtra si cumple alguno
    //         { titulo: { $regex: listadoProductoFiltro.q, $options: 'i' } }, //tiene el termino el titiulo
    //         { descripcion: { $regex: listadoProductoFiltro.q, $options: 'i'}}, //tiene el termino la descripcion
    //         { 'categorias.nombre': { $regex: listadoProductoFiltro.q, $options: 'i' } }
    //     ];
    // }

    // Rango de precios
    if (listadoProductoFiltro.getMinPrice() != null || listadoProductoFiltro.getMaxPrice() != null) {
        filter.precio = {};
        if (listadoProductoFiltro.getMinPrice() != null) filter.precio.$gte = listadoProductoFiltro.getMinPrice();
        if (listadoProductoFiltro.getMaxPrice() != null) filter.precio.$lte = listadoProductoFiltro.getMaxPrice();
    }

    // Orden
    const sort = SORT_MAP[listadoProductoFiltro.getSort()];

    // Paginación
    const pagination = {
        skip: (listadoProductoFiltro.getPage() - 1) * listadoProductoFiltro.getSize(),
        limit: listadoProductoFiltro.getSize(),
    };

    // Proyección (más adelante para limitar campos si el front lo requiere. Es decir, no devolver el objeto completo)
    const projection = null;

    return { filter, sort, pagination };
}

export { SORT_MAP };