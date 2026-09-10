import API from './api.js';

export const getCategories = async () => {
  const { data } = await API.get('/categories');
  return data.categories;
};

export const getCategoryById = async (id) => {
  const { data } = await API.get(`/categories/${id}`);
  return data.category;
};

export const createCategory = async (categoryData) => {
  const { data } = await API.post('/categories', categoryData);
  return data;
};

export const updateCategory = async (id, categoryData) => {
  const { data } = await API.put(`/categories/${id}`, categoryData);
  return data;
};

export const deleteCategory = async (id) => {
  const { data } = await API.delete(`/categories/${id}`);
  return data;
};
