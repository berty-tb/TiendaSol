import api from "./axios";

const ProductService = {
  async getAll() {
    const response = await api.get("pedidos");
    return response.data;
  }
};

export default ProductService;