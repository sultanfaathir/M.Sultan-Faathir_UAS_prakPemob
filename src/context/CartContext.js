import React, { createContext, useContext, useState, useMemo, useCallback } from "react";

// State management sederhana untuk Keranjang/Wishlist menggunakan Context + hooks,
// supaya bisa diakses dari HomeScreen (tombol tambah) maupun CartScreen (daftar & hapus).

const CartContext = createContext(null);

export function CartProvider({ children }) {
  const [items, setItems] = useState([]); // array of product objects

  const addItem = useCallback((product) => {
    setItems((prev) => {
      const alreadyIn = prev.some((p) => p.id === product.id);
      if (alreadyIn) return prev; // hindari duplikat
      return [...prev, product];
    });
  }, []);

  const removeItem = useCallback((productId) => {
    setItems((prev) => prev.filter((p) => p.id !== productId));
  }, []);

  const isInCart = useCallback(
    (productId) => items.some((p) => p.id === productId),
    [items]
  );

  const toggleItem = useCallback(
    (product) => {
      if (isInCart(product.id)) {
        removeItem(product.id);
      } else {
        addItem(product);
      }
    },
    [isInCart, addItem, removeItem]
  );

  const value = useMemo(
    () => ({ items, addItem, removeItem, isInCart, toggleItem }),
    [items, addItem, removeItem, isInCart, toggleItem]
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart harus dipakai di dalam CartProvider");
  return ctx;
}
