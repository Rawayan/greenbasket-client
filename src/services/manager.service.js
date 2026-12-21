
import api from "./api";

export const managerService = {
  getDashboard: async () => {
    const response = await api.get("/analytics/manager");
    return response.data.data;
  },

  getMyStore: async () => {
    const response = await api.get("/stores/mine");
    return response.data.data.store;
  },

  updateMyStore: async (payload) => {
    const response = await api.patch("/stores/mine", payload);
    return response.data.data.store;
  },

  getMyProducts: async () => {
    const response = await api.get("/products/mine");
    return response.data.data.products;
  },

  getCategories: async () => {
    const response = await api.get("/categories");
    return response.data.data.categories;
  },

  createProduct: async (payload) => {
    const response = await api.post("/products", payload);
    return response.data.data.product;
  },

  updateProduct: async (productId, payload) => {
    const response = await api.patch(
      `/products/${productId}`,
      payload
    );

    return response.data.data.product;
  },

  deleteProduct: async (productId) => {
    const response = await api.delete(`/products/${productId}`);
    return response.data;
  },

  uploadProductImages: async (productId, files) => {
    const formData = new FormData();

    Array.from(files).forEach((file) => {
      formData.append("images", file);
    });

    const response = await api.post(
      `/products/${productId}/images`,
      formData,
      {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      }
    );

    return response.data.data;
  },

  removeProductImage: async (productId, imageUrl) => {
    const response = await api.delete(
      `/products/${productId}/images`,
      {
        data: { imageUrl },
      }
    );

    return response.data.data;
  },

  getOrders: async (params = {}) => {
    const response = await api.get("/orders/store", { params });

    return {
      orders: response.data.data.orders,
      pagination: response.data.pagination,
    };
  },

  updateOrderStatus: async (orderId, status) => {
    const response = await api.patch(
      `/orders/${orderId}/status`,
      { status }
    );

    return response.data.data.order;
  },

  getProfile: async () => {
    const response = await api.get("/users/me");
    return response.data.data;
  },

  updateProfile: async (payload) => {
    const response = await api.patch("/users/me", payload);
    return response.data.data.user;
  },

  uploadAvatar: async (file) => {
    const formData = new FormData();
    formData.append("avatar", file);

    const response = await api.patch(
      "/users/me/avatar",
      formData,
      {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      }
    );

    return response.data.data.user;
  },
};
