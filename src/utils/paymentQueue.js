
const PAYMENT_QUEUE_KEY = "greenbasket_payment_queue";

export const paymentQueue = {
  save(queue) {
    sessionStorage.setItem(
      PAYMENT_QUEUE_KEY,
      JSON.stringify(queue)
    );
  },

  get() {
    try {
      const value = sessionStorage.getItem(PAYMENT_QUEUE_KEY);

      return value ? JSON.parse(value) : null;
    } catch {
      return null;
    }
  },

  clear() {
    sessionStorage.removeItem(PAYMENT_QUEUE_KEY);
  },
};
