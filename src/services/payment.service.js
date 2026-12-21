
import api from "./api";

export const paymentService = {
  async createCheckoutSession(orderId) {
    if (!orderId) {
      throw new Error("Order ID is required.");
    }

    const response = await api.post("/payments/checkout", {
      orderId,
    });

    const result = response.data?.data || response.data;

    if (!result?.checkoutUrl || !result?.paymentId) {
      throw new Error(
        "Stripe checkout information was not returned by the server."
      );
    }

    return result;
  },

  async getPaymentStatus(paymentId) {
    if (!paymentId) {
      throw new Error("Payment ID is required.");
    }

    const response = await api.get(`/payments/${paymentId}`);

    const payment =
      response.data?.data?.payment ||
      response.data?.payment;

    if (!payment) {
      throw new Error("Payment information was not returned.");
    }

    return payment;
  },
};
