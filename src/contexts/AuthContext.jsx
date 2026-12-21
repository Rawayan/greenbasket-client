import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";

import { authService } from "../services/auth.service";
import { tokenStorage } from "../utils/tokenStorage";

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  const isAuthenticated = Boolean(user);

  // Restore the previous session when the application starts.
  useEffect(() => {
    let mounted = true;

    const initialize = async () => {
      try {
        const currentUser =
          await authService.initializeSession();

        if (mounted) {
          setUser(currentUser || null);
        }
      } finally {
        if (mounted) {
          setLoading(false);
        }
      }
    };

    initialize();

    return () => {
      mounted = false;
    };
  }, []);

  const login = useCallback(async (credentials) => {
    const result = await authService.login(credentials);

    const accessToken = result?.data?.accessToken;
    const authenticatedUser = result?.data?.user;

    if (!accessToken || !authenticatedUser) {
      throw new Error(
        "Login response is missing authentication data."
      );
    }

    tokenStorage.set(accessToken);
    setUser(authenticatedUser);

    return authenticatedUser;
  }, []);

  const register = useCallback(async (payload) => {
    const result = await authService.register(payload);

    const accessToken = result?.data?.accessToken;
    const registeredUser = result?.data?.user;

    if (accessToken) {
      tokenStorage.set(accessToken);
      setUser(registeredUser);
    }

    return result;
  }, []);

  const googleLogin = useCallback(async (credential) => {
    const result =
      await authService.googleLogin(credential);

    const accessToken = result?.data?.accessToken;
    const authenticatedUser = result?.data?.user;

    if (!accessToken || !authenticatedUser) {
      throw new Error(
        "Google login response is missing authentication data."
      );
    }

    tokenStorage.set(accessToken);
    setUser(authenticatedUser);

    return authenticatedUser;
  }, []);

  const logout = useCallback(async () => {
    try {
      await authService.logout();
    } finally {
      tokenStorage.clear();
      setUser(null);
    }
  }, []);

  const updateUser = useCallback((updatedUser) => {
    setUser((currentUser) => ({
      ...currentUser,
      ...updatedUser,
    }));
  }, []);

  const value = useMemo(
    () => ({
      user,
      loading,
      isAuthenticated,
      login,
      register,
      googleLogin,
      logout,
      updateUser,
    }),
    [
      user,
      loading,
      isAuthenticated,
      login,
      register,
      googleLogin,
      logout,
      updateUser,
    ]
  );

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);

  if (!context) {
    throw new Error(
      "useAuth must be used inside an AuthProvider."
    );
  }

  return context;
};
