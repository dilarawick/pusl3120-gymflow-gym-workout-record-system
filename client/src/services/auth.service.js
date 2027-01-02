// Authentication and user account API calls.
import { apiRequest } from './apiClient';

export const getCurrentUser = () => apiRequest('auth/me');
export const login = (details) => apiRequest('auth/login', 'POST', details);
export const logout = () => apiRequest('auth/logout', 'POST');
export const changePassword = (currentPassword, newPassword) =>
  apiRequest('auth/password', 'POST', { currentPassword, newPassword });

// Admin only
export const listUsers = (role) => apiRequest(role ? `auth/users?role=${role}` : 'auth/users');
export const createUser = (details) => apiRequest('auth/users', 'POST', details);
export const updateUser = (id, changes) => apiRequest(`auth/users/${id}`, 'PATCH', changes);
export const deleteUser = (id) => apiRequest(`auth/users/${id}`, 'DELETE');
