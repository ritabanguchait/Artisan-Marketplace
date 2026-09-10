import API from './api.js';

export const login = async (email, password) => {
  const { data } = await API.post('/auth/login', { email, password });
  return data;
};

export const register = async (userData) => {
  const { data } = await API.post('/auth/register', userData);
  return data;
};

export const getProfile = async () => {
  const { data } = await API.get('/auth/profile');
  return data.user;
};

export const updateProfile = async (profileData) => {
  const { data } = await API.put('/auth/profile', profileData);
  return data;
};
