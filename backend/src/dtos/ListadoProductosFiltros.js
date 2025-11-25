export default class ListadoProductosFiltro {
  constructor(data = {}) {
    this.vendedorId = data.vendedorId ?? null;
    this.titulo = data.titulo ?? null;
    this.descripcion = data.descripcion ?? null;
    this.categoria = data.categoria ?? null;
    this.minPrice = data.minPrice != null ? Number(data.minPrice) : null;
    this.maxPrice = data.maxPrice != null ? Number(data.maxPrice) : null;
    this.page = data.page != null ? Number(data.page) : 1;
    this.size = data.size != null ? Number(data.size) : 20;
    this.sort = data.sort ?? null;
    this.activo = data.activo !== undefined ? Boolean(data.activo) : true;
    this.q = data.q ?? data.buscar ?? null;
  }

  getVendedorId() {
    return this.vendedorId;
  }

  getTitulo() {
    return this.titulo;
  }

  getDescripcion() {
    return this.descripcion;
  }

  getCategoria() {
    return this.categoria;
  }

  getMinPrice() {
    return this.minPrice;
  }

  getMaxPrice() {
    return this.maxPrice;
  }

  getPage() {
    return this.page;
  }

  getSize() {
    return this.size;
  }

  getSort() {
    return this.sort;
  }

  isActivo() {
    return this.activo;
  }

  getQ() {
    return this.q;
  }
}
