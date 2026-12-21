import api from "./api";

export const orderService = {
  async checkout(shippingAddress, notes = "") {
    const response = await api.post("/orders/checkout", {
      shippingAddress,
      notes,
    });

    return response.data;
  },

  async getMyOrders(params = {}) {
    const response = await api.get("/orders/my-orders", {
      params,
    });

    return response.data;
  },

  async getOrderById(orderId) {
    const response = await api.get(`/orders/${orderId}`);
    return response.data;
  },
};