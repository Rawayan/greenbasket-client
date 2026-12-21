
import api from "./api";

export const orderService = {
  async checkout(shippingAddress, notes = "") {
    const response = await api.post("/orders/", {
      shippingAddress,
      notes,
    });

    return response.data;
  },

  async getMyOrders(params = {}) {
    const response = await api.get("/orders/my", {
      params,
    });

    return response.data;
  },
};
