const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000/api';

export const getAuthToken = () => localStorage.getItem('authToken');

export const setAuthToken = (token) => localStorage.setItem('authToken', token);

export const removeAuthToken = () => localStorage.removeItem('authToken');

export const apiCall = async (endpoint, options = {}) => {
  const token = getAuthToken();
  const headers = {
    'Content-Type': 'application/json',
    ...options.headers,
  };

  if (token) {
    headers.Authorization = `Bearer ${token}`;
  }

  const response = await fetch(`${API_URL}${endpoint}`, {
    ...options,
    headers,
  });

  if (!response.ok) {
    const error = await response.json();
    throw new Error(error.error || 'API error');
  }

  return response.json();
};

// Auth API
export const authAPI = {
  register: (name, email, password) =>
    apiCall('/auth/register', {
      method: 'POST',
      body: JSON.stringify({ name, email, password }),
    }),
  login: (email, password) =>
    apiCall('/auth/login', {
      method: 'POST',
      body: JSON.stringify({ email, password }),
    }),
  getMe: () => apiCall('/auth/me'),
  logout: () => apiCall('/auth/logout', { method: 'POST' }),
};

// Products API
export const productsAPI = {
  getAll: () => apiCall('/products'),
  getFeatured: () => apiCall('/products/featured'),
  getById: (id) => apiCall(`/products/${id}`),
  create: (data) =>
    apiCall('/products', {
      method: 'POST',
      body: JSON.stringify(data),
    }),
  update: (id, data) =>
    apiCall(`/products/${id}`, {
      method: 'PUT',
      body: JSON.stringify(data),
    }),
  delete: (id) =>
    apiCall(`/products/${id}`, { method: 'DELETE' }),
};

// Cart API
export const cartAPI = {
  get: () => apiCall('/cart'),
  add: (productId, quantity, customization) =>
    apiCall('/cart/add', {
      method: 'POST',
      body: JSON.stringify({ productId, quantity, customization }),
    }),
  remove: (itemIndex) =>
    apiCall(`/cart/remove/${itemIndex}`, { method: 'POST' }),
  clear: () => apiCall('/cart/clear', { method: 'POST' }),
  update: (itemIndex, quantity) =>
    apiCall(`/cart/update/${itemIndex}`, {
      method: 'PUT',
      body: JSON.stringify({ quantity }),
    }),
};

// Orders API
export const ordersAPI = {
  getAll: () => apiCall('/orders'),
  getById: (id) => apiCall(`/orders/${id}`),
  create: (items, shippingAddress, totalPrice) =>
    apiCall('/orders', {
      method: 'POST',
      body: JSON.stringify({ items, shippingAddress, totalPrice }),
    }),
  updateStatus: (id, status) =>
    apiCall(`/orders/${id}/status`, {
      method: 'PUT',
      body: JSON.stringify({ status }),
    }),
};
