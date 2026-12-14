import { request } from './http';
export const placeOrder = (data) => request('/api/orders', { method: 'POST', body: JSON.stringify(data) });
export const getMyOrders = () => request('/api/orders/mine');
export const getAllOrders = () => request('/api/orders');
export const updateOrderStatus = (id, status) => request(`/api/orders/${id}/status`, { method: 'PATCH', body: JSON.stringify({ status }) });
