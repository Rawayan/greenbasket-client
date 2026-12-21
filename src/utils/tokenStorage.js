const ACCESS_TOKEN_KEY = "greenbasket_access_token";

export const tokenStorage = {
  get() {
    try {
      return localStorage.getItem(ACCESS_TOKEN_KEY);
    } catch {
      return null;
    }
  },

  set(token) {
    try {
      if (token) {
        localStorage.setItem(ACCESS_TOKEN_KEY, token);
      }
    } catch (error) {
      console.error("Unable to save access token:", error);
    }
  },

  clear() {
    try {
      localStorage.removeItem(ACCESS_TOKEN_KEY);
    } catch (error) {
      console.error("Unable to clear access token:", error);
    }
  },
};
