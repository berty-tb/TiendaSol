const SORT_MAP = {
    price_asc:  { precio: 1, _id: 1 },
    price_desc: { precio: -1, _id: 1 },
    sold_desc:  { soldCount: -1, _id: 1 },
};

export function mapToMongoCriteria(listadoProductoFiltro) {

    const filter = { vendedor: listadoProductoFiltro.vendedorId, activo: listadoProductoFiltro.activo }; //Solo filrar por productos activos

    // Filtros independientes
    if (listadoProductoFiltro.titulo) {
        filter.titulo = { $regex: escapeRegExp(listadoProductoFiltro.titulo), $options: 'i' }; // contiene, case-insensitive
    }
    if (listadoProductoFiltro.descripcion) {
        filter.descripcion = { $regex: escapeRegExp(listadoProductoFiltro.descripcion), $options: 'i' };
    }

    // Categoría por nombre dentro del array
    if (listadoProductoFiltro.categoria) {
        filter['categorias.nombre'] = listadoProductoFiltro.categoria;
    }

    if (vo.q) {
        filter.$or = [ //filtra si cumple alguno
            { titulo: { $regex: vo.q, $options: 'i' } }, //tiene el termino el titiulo
            { descripcion: { $regex: vo.q, $options: 'i'}}, //tiene el termino la descripcion
            { 'categorias.nombre': { $regex: vo.q, $options: 'i' } }
        ];
    }

    // Rango de precios
    if (listadoProductoFiltro.minPrice != null || listadoProductoFiltro.maxPrice != null) {
        filter.precio = {};
        if (listadoProductoFiltro.minPrice != null) filter.precio.$gte = listadoProductoFiltro.minPrice;
        if (listadoProductoFiltro.maxPrice != null) filter.precio.$lte = listadoProductoFiltro.maxPrice;
    }

    // Orden
    const sort = SORT_MAP[listadoProductoFiltro.sort];

    // Paginación
    const pagination = {
        skip: (listadoProductoFiltro.page - 1) * listadoProductoFiltro.size,
        limit: listadoProductoFiltro.size,
    };

    // Proyección (más adelante para limitar campos si el front lo requiere. Es decir, no devolver el objeto completo)
    const projection = null;

    return { filter, sort, pagination };
}

export { SORT_MAP };