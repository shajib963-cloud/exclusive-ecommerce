"use client";

import React, { createContext, useContext, useEffect, useState } from "react";
import { Provider } from "react-redux";
import { store } from "@/store";

const StoreContext = createContext(null);

export function StoreProvider({ children }) {
  const [cart, setCart] = useState([]);
  const [wishlist, setWishlist] = useState([]);
  const [isHydrated, setIsHydrated] = useState(false);

  useEffect(() => {
    try {
      const savedCart =
        localStorage.getItem("exclusive_cart_items") ||
        localStorage.getItem("exclusive_cart") ||
        localStorage.getItem("cart");
      const savedWishlist =
        localStorage.getItem("exclusive_wishlist_items") ||
        localStorage.getItem("exclusive_wishlist") ||
        localStorage.getItem("wishlist");

      if (savedCart) {
        const parsedCart = JSON.parse(savedCart);
        setCart(
          Array.isArray(parsedCart)
            ? parsedCart
            : Array.isArray(parsedCart?.items)
            ? parsedCart.items
            : []
        );
      }

      if (savedWishlist) {
        const parsedWishlist = JSON.parse(savedWishlist);
        setWishlist(
          Array.isArray(parsedWishlist)
            ? parsedWishlist
            : Array.isArray(parsedWishlist?.items)
            ? parsedWishlist.items
            : []
        );
      }
    } catch (error) {
      console.error("Failed to load store data from localStorage:", error);
    } finally {
      setIsHydrated(true);
    }
  }, []);

  useEffect(() => {
    if (!isHydrated) return;
    try {
      const serialized = JSON.stringify(cart);
      localStorage.setItem("exclusive_cart_items", serialized);
      localStorage.setItem("exclusive_cart", serialized);
      localStorage.setItem("cart", serialized);
    } catch (error) {
      console.error("Failed to save cart:", error);
    }
  }, [cart, isHydrated]);

  useEffect(() => {
    if (!isHydrated) return;
    try {
      const serialized = JSON.stringify(wishlist);
      localStorage.setItem("exclusive_wishlist_items", serialized);
      localStorage.setItem("exclusive_wishlist", serialized);
      localStorage.setItem("wishlist", serialized);
    } catch (error) {
      console.error("Failed to save wishlist:", error);
    }
  }, [wishlist, isHydrated]);

  const addToCart = (product, quantity = 1) => {
    setCart((prev) => {
      const existingIndex = prev.findIndex(
        (item) => String(item.id) === String(product.id)
      );
      if (existingIndex > -1) {
        const updated = [...prev];
        updated[existingIndex] = {
          ...updated[existingIndex],
          quantity: (Number(updated[existingIndex].quantity) || 1) + quantity,
        };
        return updated;
      }
      return [...prev, { ...product, quantity }];
    });
  };

  const toggleWishlist = (product) => {
    if (!product || product.id === undefined) return;
    setWishlist((prev) => {
      const exists = prev.some(
        (item) => String(item.id) === String(product.id)
      );
      if (exists) {
        return prev.filter((item) => String(item.id) !== String(product.id));
      }
      return [...prev, product];
    });
  };

  const isInWishlist = (productId) => {
    return wishlist.some((item) => String(item.id) === String(productId));
  };

  const cartCount = cart.reduce(
    (sum, item) => sum + (Number(item?.quantity) || 1),
    0
  );
  const wishlistCount = wishlist.length;

  return (
    <StoreContext.Provider
      value={{
        cart,
        cartCount,
        addToCart,
        wishlist,
        wishlistCount,
        toggleWishlist,
        isInWishlist,
      }}
    >
      {children}
    </StoreContext.Provider>
  );
}

export default function Providers({ children }) {
  return (
    <Provider store={store}>
      <StoreProvider>{children}</StoreProvider>
    </Provider>
  );
}

export function useStore() {
  const ctx = useContext(StoreContext);
  if (!ctx) {
    throw new Error("useStore must be used inside StoreProvider");
  }
  return ctx;
}