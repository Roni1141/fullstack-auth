import api from "./api";
import authService from "./authService";

const getToken = () => authService.getCurrentUser()?.token || "";

export const postService = {
    getAll: async () => api.get('/posts'),
    getById: async (id) => api.get(`/posts/${id}`),
    create: async (data) =>
        api.post('/posts', data, { headers: { Authorization: "Bearer " + getToken() }}),
    update: async (id, data) =>
        api.put(`/posts/${id}`, data, { headers: { Authorization: "Bearer " + getToken() }}),
    delete: async (id) =>
        api.delete(`/posts/${id}`, { headers: { Authorization: "Bearer " + getToken() }})
};
