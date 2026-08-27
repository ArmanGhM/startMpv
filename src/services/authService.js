import api from './api';

export const loginUser = (username, password) =>
  api.post('/accounts/login/', { username, password });

export const logoutUser = (refreshToken) =>
  api.post('/accounts/logout/', { refresh: refreshToken });

export const getProfile = () =>
  api.get('/accounts/profile/');

export const updateProfile = (data) =>
  api.patch('/accounts/profile/', data);