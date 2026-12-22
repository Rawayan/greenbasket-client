
import api from "./api";

export const customerService = {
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

  getOrders: async (params = {}) => {
    const response = await api.get("/orders/my", { params });

    return {
      orders: response.data.data.orders || [],
      pagination: response.data.pagination || {
        totalOrders: 0,
        currentPage: 1,
        totalPages: 1,
        limit: 10,
      },
    };
  },

  getDashboard: async () => {
    const response = await api.get("/analytics/customer");
    return response.data.data;
  },

  cancelOrder: async (orderId, reason = "") => {
    const response = await api.patch(
      `/orders/${orderId}/cancel`,
      { reason }
    );

    return response.data.data.order;
  },
};
