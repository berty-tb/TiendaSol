import React, { createContext, useContext, useEffect, useState, useCallback } from "react";
import * as cartService from "../services/cartService";

const CartContext = createContext({
  cart: [],
  loading: true,
  subtotal: 0,
  addItem: async () => {},
  removeItem: async () => {},
  updateQuantity: async () => {},
  clear: async () => {},
  reload: async () => {},
});

export function CartProvider({ children }) {
  const [cart, setCart] = useState([]);
  const [loading, setLoading] = useState(true);

  const load = useCallback(async () => {
    setLoading(true);
    try {
      const items = await cartService.getCart();
      setCart(items || []);
    } catch (err) {
      console.error("CartProvider.load", err);
      setCart([]);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    load();

    const onStorage = (e) => {
      if (e.key === "cart") {
        load();
      }
    };
    window.addEventListener("storage", onStorage);
    return () => window.removeEventListener("storage", onStorage);
  }, [load]);

  const addItem = useCallback(
      async (item) => {
        setLoading(true);
        try {
          const updated = await cartService.addItem(item);
          setCart(updated);
        } catch (err) {
          console.error("CartProvider.addItem", err);
          throw err;
        } finally {
          setLoading(false);
        }
      },
      [setCart]
  );

  const removeItem = useCallback(
      async (productId) => {
        setLoading(true);
        try {
          const updated = await cartService.removeItem(productId);
          setCart(updated);
        } catch (err) {
          console.error("CartProvider.removeItem", err);
          throw err;
        } finally {
          setLoading(false);
        }
      },
      [setCart]
  );

  const updateQuantity = useCallback(
      async (productId, quantity) => {
        setLoading(true);
        try {
          const updated = await cartService.updateQuantity(productId, quantity);
          setCart(updated);
        } catch (err) {
          console.error("CartProvider.updateQuantity", err);
          throw err;
        } finally {
          setLoading(false);
        }
      },
      [setCart]
  );

  const clear = useCallback(async () => {
    setLoading(true);
    try {
      const updated = await cartService.clearCart();
      setCart(updated);
    } catch (err) {
      console.error("CartProvider.clear", err);
      throw err;
    } finally {
      setLoading(false);
    }
  }, [setCart]);

  const subtotal = cart.reduce((s, it) => s + (it.price || 0) * (it.quantity || 0), 0);

  return (
      <CartContext.Provider
          value={{
            cart,
            loading,
            subtotal,
            addItem,
            removeItem,
            updateQuantity,
            clear,
            reload: load,
          }}
      >
        {children}
      </CartContext.Provider>
  );
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) {
    throw new Error("useCart must be used within a CartProvider");
  }
  return ctx;
}