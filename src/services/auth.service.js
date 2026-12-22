import api, { refreshAccessToken } from "./api";

import { tokenStorage } from "../utils/tokenStorage";

let bootstrapPromise = null;

export const authService = {
  async register(payload) {
    const isFormData =
      typeof FormData !== "undefined" && payload instanceof FormData;

    const response = await api.post("/auth/register", payload, {
      headers: isFormData
        ? { "Content-Type": "multipart/form-data" }
        : undefined,
    });

    return response.data;
  },

  async login(payload) {
    const response = await api.post(
      "/auth/login",
      payload
    );

    return response.data;
  },

  async googleLogin(credential) {
    const response = await api.post(
      "/auth/google",
      { credential }
    );

    return response.data;
  },

  async getMe() {
    const response = await api.get("/auth/me");

    return response.data?.data?.user;
  },

  async refresh() {
    return refreshAccessToken();
  },

  async logout() {
    const response = await api.post("/auth/logout");

    return response.data;
  },

  async forgotPassword(email) {
    const response = await api.post(
      "/auth/forgot-password",
      { email }
    );

    return response.data;
  },

  async resetPassword(payload) {
    const response = await api.post(
      "/auth/reset-password",
      payload
    );

    return response.data;
  },

  async initializeSession() {
    if (!bootstrapPromise) {
      bootstrapPromise = (async () => {
        try {
          if (!tokenStorage.get()) {
            await refreshAccessToken();
          }

          return await this.getMe();
        } catch {
          tokenStorage.clear();
          return null;
        }
      })().finally(() => {
        bootstrapPromise = null;
      });
    }

    return bootstrapPromise;
  },
};
