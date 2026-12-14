import { request } from './http';
export const registerUser = (data) => request('/api/auth/register', { method: 'POST', body: JSON.stringify(data) });
export const loginUser = (data) => request('/api/auth/login', { method: 'POST', body: JSON.stringify(data) });
export const getCurrentUser = () => request('/api/auth/me');
