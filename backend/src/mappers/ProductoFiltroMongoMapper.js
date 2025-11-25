import sortMap from "../Utils/SortMap.js";
import {escapeRegExp} from "../Utils/regex.js";

const MAX_PAGE_SIZE = 100;

export default function mapToMongoCriteria(listadoProductoFiltro) {
  const filter = {activo: listadoProductoFiltro.isActivo()};

  if (listadoProductoFiltro.getVendedorId()) {
    filter.vendedor = listadoProductoFiltro.getVendedorId();
  }

  let projection = {};
  let sort = sortMap[listadoProductoFiltro.getSort()] || {};

  const q = listadoProductoFiltro.getQ ? listadoProductoFiltro.getQ() : (listadoProductoFiltro.q || null);

  if (q && q.trim() !== "") {
    filter.$text = {$search: q.trim()};
    projection.score = {$meta: "textScore"};

    if (!listadoProductoFiltro.getSort()) {
      sort = {score: {$meta: "textScore"}};
    }
  } else {
    if (listadoProductoFiltro.getTitulo()) {
      filter.titulo = {$regex: escapeRegExp(listadoProductoFiltro.getTitulo()), $options: 'i'};
    }

    if (listadoProductoFiltro.getDescripcion()) {
      filter.descripcion = {$regex: escapeRegExp(listadoProductoFiltro.getDescripcion()), $options: 'i'};
    }

    if (listadoProductoFiltro.getCategoria()) {
      filter['categorias.nombre'] = {$regex: `^${escapeRegExp(listadoProductoFiltro.getCategoria())}$`, $options: 'i'};
    }
  }

  if (listadoProductoFiltro.getMinPrice() != null || listadoProductoFiltro.getMaxPrice() != null) {
    filter.precio = {};
    if (listadoProductoFiltro.getMinPrice() != null) filter.precio.$gte = listadoProductoFiltro.getMinPrice();
    if (listadoProductoFiltro.getMaxPrice() != null) filter.precio.$lte = listadoProductoFiltro.getMaxPrice();
  }

  const page = Math.max(1, Number(listadoProductoFiltro.getPage() || 1));
  let size = Number(listadoProductoFiltro.getSize() || 20);
  size = Math.min(size, MAX_PAGE_SIZE);

  const pagination = {
    skip: (page - 1) * size,
    limit: size
  };

  return {filter, sort, pagination, projection};
}