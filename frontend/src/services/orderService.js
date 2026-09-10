import API from './api.js';

export const createOrder = async (orderData) => {
  const { data } = await API.post('/orders', orderData);
  return data.order;
};

export const getMyOrders = async (status = '') => {
  const params = status && status !== 'All Orders' ? { status } : {};
  const { data } = await API.get('/orders/my-orders', { params });
  return data.orders;
};

export const getOrderById = async (id) => {
  const { data } = await API.get(`/orders/${id}`);
  return data.order;
};

export const getAllOrders = async (status = '') => {
  const params = status && status !== 'All Orders' ? { status } : {};
  const { data } = await API.get('/orders', { params });
  return data.orders;
};

export const updateOrderStatus = async (id, status) => {
  const { data } = await API.put(`/orders/${id}/status`, { status });
  return data.order;
};

export const getDashboardStats = async () => {
  const { data } = await API.get('/dashboard/stats');
  return data;
};
