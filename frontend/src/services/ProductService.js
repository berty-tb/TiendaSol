import api from "./axios";

const ProductService = {
  async getAll() {
    const response = await api.get("productos");
    return response.data;
  },

  async getById(id) {
    const response = await api.get(`productos/${id}`);
    return response.data;
  },
};

export default ProductService;
