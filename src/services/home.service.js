const API_URL = (
  import.meta.env.VITE_API_URL || "http://localhost:5000/api/v1"
).replace(/\/+$/, "");

const request = async (endpoint, signal) => {
  const response = await fetch(`${API_URL}${endpoint}`, {
    method: "GET",
    headers: {
      Accept: "application/json",
    },
    credentials: "include",
    signal,
  });

  let result;

  try {
    result = await response.json();
  } catch {
    throw new Error("The server returned an invalid response.");
  }

  if (!response.ok || result.success === false) {
    throw new Error(
      result.message || "Unable to load homepage information."
    );
  }

  return result;
};

export const homeService = {
  async getCategories(signal) {
    const result = await request("/categories", signal);

    return result.data?.categories || [];
  },

  async getProducts(signal) {
    const result = await request(
      "/products?page=1&limit=24&sort=newest",
      signal
    );

    return result.data?.products || [];
  },
};
