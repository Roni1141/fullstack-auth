import api from "./api";
import authService from "./authService";

const getToken = () => {
    const user = authService.getCurrentUser();
    return user?.token || "";
};

const getItems = async () => {
    const response = await api.get('/api/items', {
        headers: { Authorization: `Bearer ${getToken()}` }
    });
    return response.data;
};

const getItem = async (id) => {
    const response = await api.get(`/api/items/${id}`, {
        headers: { Authorization: `Bearer ${getToken()}` }
    });
    return response.data;
};

const createItem = async (data) => {
    const response = await api.post('/api/items', data, {
        headers: { Authorization: `Bearer ${getToken()}` }
    });
    return response.data;
};

const updateItem = async (id, data) => {
    const response = await api.put(`/api/items/${id}`, data, {
        headers: { Authorization: `Bearer ${getToken()}` }
    });
    return response.data;
};

const deleteItem = async (id) => {
    const response = await api.delete(`/api/items/${id}`, {
        headers: { Authorization: `Bearer ${getToken()}` }
    });
    return response.data;
};

export default {
    getItems,
    getItem,
    createItem,
    updateItem,
    deleteItem
};
