import api from "./axios";

const ProductService = {
  async getAll() {
    
    const response = await api.get("productos?sort=price_asc");
    return response.data;
  },

  async getAllWithFilters(filters) {
    const params = new URLSearchParams();
    
    if (filters.vendedorId) params.append('vendedorId', filters.vendedorId);
    if (filters.titulo) params.append('titulo', filters.titulo);
    if (filters.descripcion) params.append('descripcion', filters.descripcion);
    if (filters.categoria) params.append('categoria', filters.categoria);
    if (filters.minPrice) params.append('minPrice', filters.minPrice);
    if (filters.maxPrice) params.append('maxPrice', filters.maxPrice);
    
    // Paginado
    if (filters.page) params.append('page', filters.page);
    if (filters.size) params.append('size', filters.size);

    params.append('sort', filters.sort || 'price_asc');// valor x defecto asc
    
    const response = await api.get(`productos?${params.toString()}`);
    return response.data;
  },

  async getById(id) {
    const response = await api.get(`productos/${id}`);
    return response.data;
  },
};

export default ProductService;