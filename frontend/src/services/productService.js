import api from './api';

const productService = {
  getAllProducts: async () => {
    const response = await api.get('/products');
    return response.data;
  },

  getProductById: async (id) => {
    const response = await api.get(`/products/${id}`);
    return response.data;
  },

  getProductsByCategoryId: async (categoryId) => {
    const response = await api.get(`/products/category/${categoryId}`);
    return response.data;
  },

  createProduct: async (productDTO) => {
    const response = await api.post('/products', productDTO);
    return response.data;
  },

  updateProduct: async (id, productDTO) => {
    const response = await api.put(`/products/${id}`, productDTO);
    return response.data;
  },

  deleteProduct: async (id) => {
    await api.delete(`/products/${id}`);
  }
};

export default productService;
