const SORT_MAP = {
    price_asc:  { precio: 1, _id: 1 },
    price_desc: { precio: -1, _id: 1 },
    sold_desc:  { soldCount: -1, _id: 1 },
};

export function mapToMongoCriteria(vo) {

    const filter = { vendedor: vo.vendedorId, activo: vo.activo }; //Solo filrar por productos activos

    // Búsqueda textual
    if (vo.q) {
        filter.$text = { $search: vo.q };
    }

    // Categoría por nombre dentro del array
    if (vo.categoria) {
        filter['categorias.nombre'] = vo.categoria;
    }

    if (vo.q) {
        filter.$or = [ //filtra si cumple alguno
            { titulo: { $regex: vo.q, $options: 'i' } }, //tiene el termino el titiulo
            { descripcion: { $regex: vo.q, $options: 'i'}}, //tiene el termino la descripcion
            { 'categorias.nombre': { $regex: vo.q, $options: 'i' } }
        ];
    }

    // Rango de precios
    if (vo.minPrice != null || vo.maxPrice != null) {
        filter.precio = {};
        if (vo.minPrice != null) filter.precio.$gte = vo.minPrice;
        if (vo.maxPrice != null) filter.precio.$lte = vo.maxPrice;
    }

    // Orden
    const sort = SORT_MAP[vo.sort];

    // Paginación
    const pagination = {
        skip: (vo.page - 1) * vo.size,
        limit: vo.size,
    };

    // Proyección (más adelante para limitar campos si el front lo requiere)
   // const projection = null;

    return { filter, sort, pagination };
}

export { SORT_MAP };