
import api from "./api";

export const getProducts = async (params = {}) => {
  const response = await api.get("/products", { params });
  return response.data;
};

export const getCategories = async () => {
  const response = await api.get("/categories");
  return response.data;
};

export const getStores = async () => {
  const response = await api.get("/stores/public");
  return response.data;
};

export const getProductById = async (id) => {
  if (!id) {
    throw new Error("Product ID is required.");
  }

  const response = await api.get(`/products/${id}`);
  return response.data;
};

// Keep the existing service-object API compatible
export const productService = {
  getProducts,
  getCategories,
  getStores,
  getProductById,
};

export default productService;
