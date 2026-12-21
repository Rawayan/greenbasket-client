import api from "./api";

export const productService = {
  async getProducts(params = {}) {
    const response = await api.get("/products", { params });
    return response.data;
  },

  async getCategories() {
    const response = await api.get("/categories");
    return response.data;
  },

  async getStores() {
    const response = await api.get("/stores");
    return response.data;
  },

  async getProductById(id) {
    const response = await api.get(`/products/${id}`);
    return response.data;
  },
};
