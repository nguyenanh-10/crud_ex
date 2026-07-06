import api from './api';

const categoryService = {
  getAllCategories: async () => {
    const response = await api.get('/categories');
    return response.data;
  },

  getCategoryById: async (id) => {
    const response = await api.get(`/categories/${id}`);
    return response.data;
  },

  createCategory: async (categoryDTO) => {
    const response = await api.post('/categories', categoryDTO);
    return response.data;
  },

  updateCategory: async (id, categoryDTO) => {
    const response = await api.put(`/categories/${id}`, categoryDTO);
    return response.data;
  },

  deleteCategory: async (id) => {
    await api.delete(`/categories/${id}`);
  }
};

export default categoryService;
