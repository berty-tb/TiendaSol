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

    const filter = { vendedor: listadoProductoFiltro.vendedorId, activo: listadoProductoFiltro.activo }; //Solo filrar por productos activos

    // Filtros independientes
    if (listadoProductoFiltro.titulo) {
        filter.titulo = { $regex: escapeRegExp(listadoProductoFiltro.titulo), $options: 'i' }; // contiene, case-insensitive
    }
    if (listadoProductoFiltro.descripcion) {
        filter.descripcion = { $regex: escapeRegExp(listadoProductoFiltro.descripcion), $options: 'i' };
    }

    // Categoría por nombre dentro del array (case-insensitive)
    if (listadoProductoFiltro.categoria) {
        filter['categorias.nombre'] = { $regex: `^${escapeRegExp(listadoProductoFiltro.categoria)}$`, $options: 'i' };
    }

    // if (listadoProductoFiltro.q) {
    //     filter.$or = [ //filtra si cumple alguno
    //         { titulo: { $regex: listadoProductoFiltro.q, $options: 'i' } }, //tiene el termino el titiulo
    //         { descripcion: { $regex: listadoProductoFiltro.q, $options: 'i'}}, //tiene el termino la descripcion
    //         { 'categorias.nombre': { $regex: listadoProductoFiltro.q, $options: 'i' } }
    //     ];
    // }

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