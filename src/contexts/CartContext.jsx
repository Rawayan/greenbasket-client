import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";

import { useAuth } from "./AuthContext";
import { cartService } from "../services/cart.service";

const CartContext = createContext(null);

const normalizeCart = (result) => {
  const data = result?.data || result;

  if (Array.isArray(data?.items)) {
    return data;
  }

  if (Array.isArray(data?.cart?.items)) {
    return data.cart;
  }

  return { ...data?.cart, items: [] };
};

export const CartProvider = ({ children }) => {
  const { user } = useAuth();

  const [cart, setCart] = useState({ items: [] });
  const [loading, setLoading] = useState(false);
  const [cartActionLoading, setCartActionLoading] = useState(false);

  const isAuthenticated = Boolean(user);

  const refreshCart = useCallback(async () => {
    if (!isAuthenticated) {
      setCart({ items: [] });
      return;
    }

    setLoading(true);

    try {
      const result = await cartService.getCart();
      setCart(normalizeCart(result));
    } catch (error) {
      setCart({ items: [] });
      throw error;
    } finally {
      setLoading(false);
    }
  }, [isAuthenticated]);

  useEffect(() => {
    let active = true;

    const load = async () => {
      if (!isAuthenticated) {
        setCart({ items: [] });
        return;
      }

      setLoading(true);

      try {
        const result = await cartService.getCart();

        if (active) {
          setCart(normalizeCart(result));
        }
      } catch {
        if (active) {
          setCart({ items: [] });
        }
      } finally {
        if (active) setLoading(false);
      }
    };

    load();

    return () => {
      active = false;
    };
  }, [isAuthenticated]);

  const addToCart = async (productId, quantity = 1) => {
    setCartActionLoading(true);

    try {
      const result = await cartService.addItem(
        productId,
        quantity
      );

      if (result?.data?.items || result?.data?.cart) {
        setCart(normalizeCart(result));
      } else {
        await refreshCart();
      }

      return result;
    } finally {
      setCartActionLoading(false);
    }
  };

  const updateQuantity = async (productId, quantity) => {
    setCartActionLoading(true);

    try {
      const result = await cartService.updateQuantity(
        productId,
        quantity
      );

      if (result?.data?.items || result?.data?.cart) {
        setCart(normalizeCart(result));
      } else {
        await refreshCart();
      }

      return result;
    } finally {
      setCartActionLoading(false);
    }
  };

  const removeItem = async (productId) => {
    setCartActionLoading(true);

    try {
      await cartService.removeItem(productId);
      await refreshCart();
    } finally {
      setCartActionLoading(false);
    }
  };

  const clearCart = async () => {
    setCartActionLoading(true);

    try {
      await cartService.clearCart();
      setCart({ items: [] });
    } finally {
      setCartActionLoading(false);
    }
  };

  const items = cart.items || [];

  const itemCount = items.reduce(
    (total, item) => total + Number(item.quantity || 0),
    0
  );

  const subtotal = Number(
    cart.subtotal ??
    cart.total ??
    items.reduce((total, item) => {
      const product = item.product || {};
      const price = Number(
        item.unitPrice ?? product.price ?? item.price ?? 0
      );

      return total + price * Number(item.quantity || 0);
    }, 0)
  );

  const value = useMemo(
    () => ({
      cart,
      items,
      itemCount,
      subtotal,
      loading,
      cartActionLoading,
      refreshCart,
      addToCart,
      updateQuantity,
      removeItem,
      clearCart,
    }),
    [
      cart,
      items,
      itemCount,
      subtotal,
      loading,
      cartActionLoading,
      refreshCart,
    ]
  );

  return (
    <CartContext.Provider value={value}>
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => {
  const context = useContext(CartContext);

  if (!context) {
    throw new Error("useCart must be used inside CartProvider");
  }

  return context;
};
