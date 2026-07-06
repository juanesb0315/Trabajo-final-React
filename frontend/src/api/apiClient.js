import axios from 'axios';

const API_URL = 'http://localhost:5000/api';

const apiClient = axios.create({
    baseURL: API_URL,
    headers: {
        'Content-Type': 'application/json',
    },
});

// Add token to requests if available
apiClient.interceptors.request.use(
    (config) => {
        const token = localStorage.getItem('token');
        if (token) {
            config.headers.Authorization = `Bearer ${token}`;
        }
        return config;
    },
    (error) => Promise.reject(error)
);

// Auth endpoints
export const authAPI = {
    login: (email, password) => apiClient.post('/auth/login', { email, password }),
    register: (userData) => apiClient.post('/auth/register', userData),
    registerAdmin: (userData) => apiClient.post('/auth/register-admin', userData),
};

// Products endpoints
export const productsAPI = {
    getAll: () => apiClient.get('/products'),
    getById: (id) => apiClient.get(`/products/${id}`),
    create: (product) => apiClient.post('/products', product),
    update: (id, product) => apiClient.put(`/products/${id}`, product),
    delete: (id) => apiClient.delete(`/products/${id}`),
};

// Orders endpoints
export const ordersAPI = {
    create: (orderData) => apiClient.post('/orders', orderData),
    getUserOrders: (userId) => apiClient.get(`/orders/user?userId=${userId}`),
    getAll: () => apiClient.get('/orders'),
    getById: (id) => apiClient.get(`/orders/${id}`),
    updateStatus: (id, status) => apiClient.put(`/orders/${id}/status`, { status }),
};

// Users endpoints
export const usersAPI = {
    getAll: () => apiClient.get('/users'),
    getById: (id) => apiClient.get(`/users/${id}`),
};

export default apiClient;