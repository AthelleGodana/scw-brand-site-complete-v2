import { apiCall } from './api';

// Checkout API
export const checkoutAPI = {
  createOrder: (orderData) =>
    apiCall('/checkout/create-order', {
      method: 'POST',
      body: JSON.stringify(orderData),
    }),
  initiateMpesa: (data) =>
    apiCall('/checkout/initiate-mpesa', {
      method: 'POST',
      body: JSON.stringify(data),
    }),
  processPayment: (data) =>
    apiCall('/checkout/process-payment', {
      method: 'POST',
      body: JSON.stringify(data),
    }),
  getOrder: (orderId) => apiCall(`/checkout/order/${orderId}`),
};

// Admin Statistics
export const adminAPI = {
  // Dashboard Stats
  getStats: () => apiCall('/admin/stats'),

  // Orders Management
  getAllOrders: (page = 1, limit = 10) =>
    apiCall(`/admin/orders?page=${page}&limit=${limit}`),
  getOrderById: (id) => apiCall(`/admin/orders/${id}`),
  updateOrderStatus: (id, status) =>
    apiCall(`/admin/orders/${id}/status`, {
      method: 'PUT',
      body: JSON.stringify({ status }),
    }),

  // Analytics
  getSalesAnalytics: (period = 'monthly') =>
    apiCall(`/admin/analytics/sales?period=${period}`),
  getTopProducts: (limit = 10) =>
    apiCall(`/admin/analytics/top-products?limit=${limit}`),

  // Users Management
  getAllUsers: (page = 1, limit = 10) =>
    apiCall(`/admin/users?page=${page}&limit=${limit}`),
  updateUserRole: (id, role) =>
    apiCall(`/admin/users/${id}/role`, {
      method: 'PUT',
      body: JSON.stringify({ role }),
    }),

  // Products Management (Admin)
  getAllProducts: (page = 1, limit = 10) =>
    apiCall(`/admin/products?page=${page}&limit=${limit}`),
  createProduct: (data) =>
    apiCall('/products', {
      method: 'POST',
      body: JSON.stringify(data),
    }),
  updateProduct: (id, data) =>
    apiCall(`/products/${id}`, {
      method: 'PUT',
      body: JSON.stringify(data),
    }),
  deleteProduct: (id) =>
    apiCall(`/products/${id}`, { method: 'DELETE' }),
};
