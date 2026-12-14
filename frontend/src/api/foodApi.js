import { request } from './http';

export const getFoods = (params = {}) => {
  const query = new URLSearchParams(params).toString();
  return request(`/api/foods${query ? `?${query}` : ''}`);
};
export const getAdminFoods = () => request('/api/foods/admin/all');
export const getFoodById = (id) => request(`/api/foods/${id}`);
export const createFood = (foodData) => request('/api/foods', { method: 'POST', body: JSON.stringify(foodData) });
export const updateFood = (id, foodData) => request(`/api/foods/${id}`, { method: 'PUT', body: JSON.stringify(foodData) });
export const deleteFood = (id) => request(`/api/foods/${id}`, { method: 'DELETE' });
