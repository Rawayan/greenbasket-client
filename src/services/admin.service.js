
import api from "./api";

export const adminService = {
  // Dashboard analytics
  getDashboard: async () => {
    const { data } = await api.get("/analytics/admin");
    return data.data;
  },

  // Users
  getUsers: async (params = {}) => {
    const { data } = await api.get("/users/admin", { params });
    return data.data;
  },

  updateUserRole: async (userId, role) => {
    const { data } = await api.patch(
      `/users/admin/${userId}/role`,
      { role }
    );
    return data.data;
  },

  updateUserStatus: async (userId, isActive) => {
    const { data } = await api.patch(
      `/users/admin/${userId}/status`,
      { isActive }
    );
    return data.data;
  },

  // Stores
  getStores: async (params = {}) => {
    const { data } = await api.get("/stores", { params });
    return data.data;
  },

  createStore: async (payload) => {
    const { data } = await api.post("/stores", payload);
    return data.data;
  },

  updateStore: async (storeId, payload) => {
    const { data } = await api.patch(
      `/stores/${storeId}`,
      payload
    );
    return data.data;
  },

  assignStoreManager: async (storeId, managerId) => {
    const { data } = await api.patch(
      `/stores/${storeId}/manager`,
      { managerId }
    );
    return data.data;
  },

  updateManagerStatus: async (managerId, isActive) => {
    const { data } = await api.patch(
      `/stores/managers/${managerId}/status`,
      { isActive }
    );
    return data.data;
  },

  // Categories
  getCategories: async () => {
    const { data } = await api.get("/categories/admin/all");
    return data.data;
  },

  createCategory: async (payload) => {
    const { data } = await api.post("/categories", payload);
    return data.data;
  },

  updateCategory: async (categoryId, payload) => {
    const { data } = await api.patch(
      `/categories/${categoryId}`,
      payload
    );
    return data.data;
  },

  activateCategory: async (categoryId) => {
    const { data } = await api.patch(
      `/categories/${categoryId}/activate`
    );
    return data.data;
  },

  deactivateCategory: async (categoryId) => {
    const { data } = await api.delete(
      `/categories/${categoryId}`
    );
    return data.data;
  },

  // Products
  getProducts: async (params = {}) => {
    const { data } = await api.get("/products", { params });
    return data.data;
  },

  createProduct: async (payload) => {
    const { data } = await api.post("/products", payload);
    return data.data;
  },

  updateProduct: async (productId, payload) => {
    const { data } = await api.patch(
      `/products/${productId}`,
      payload
    );
    return data.data;
  },

  deleteProduct: async (productId) => {
    const { data } = await api.delete(
      `/products/${productId}`
    );
    return data.data;
  },

  // Product image upload
  uploadProductImages: async (productId, files) => {
    const formData = new FormData();

    Array.from(files).forEach((file) => {
      formData.append("images", file);
    });

    const { data } = await api.post(
      `/products/${productId}/images`,
      formData,
      {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      }
    );

    return data.data;
  },

  // Product image removal
  removeProductImage: async (productId, imageUrl) => {
    const { data } = await api.delete(
      `/products/${productId}/images`,
      {
        data: { imageUrl },
      }
    );

    return data.data;
  },

  // Orders
  getOrders: async (params = {}) => {
    const { data } = await api.get("/orders/admin/all", {
      params,
    });

    return data;
  },
};

export default adminService;
