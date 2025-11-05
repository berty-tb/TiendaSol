import api from "./axios.js"

const UserService = {
    async login(userData) {
        const response = await api.post("usuarios/login", userData);
        return response.data;
    },

    async register(userData) {
        const response = await api.post("usuarios/register", userData);
        return response.data;
    }
}

export default UserService; 