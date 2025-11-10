import api from "./axios";

const PedidoService = {
  async getAll() {
    const response = await api.get("pedidos");
    return response.data;
  }
};

export default PedidoService;