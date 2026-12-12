"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";

const WISHLIST_STORAGE_KEY = "exclusive_wishlist_items";
const SECONDARY_WISHLIST_KEY = "exclusive_wishlist";
const LEGACY_WISHLIST_KEY = "wishlist";
const CART_STORAGE_KEY = "exclusive_cart_items";
const LEGACY_CART_KEY = "cart";

function readWishlistFromStorage() {
  if (typeof window === "undefined") return [];
  try {
    const raw =
      window.localStorage.getItem(WISHLIST_STORAGE_KEY) ||
      window.localStorage.getItem(SECONDARY_WISHLIST_KEY) ||
      window.localStorage.getItem(LEGACY_WISHLIST_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed)) return parsed;
    if (parsed && Array.isArray(parsed.items)) return parsed.items;
    return [];
  } catch {
    return [];
  }
}

function writeWishlistToStorage(items) {
  try {
    const serialized = JSON.stringify(items);
    window.localStorage.setItem(WISHLIST_STORAGE_KEY, serialized);
    window.localStorage.setItem(SECONDARY_WISHLIST_KEY, serialized);
    window.localStorage.setItem(LEGACY_WISHLIST_KEY, serialized);
    queueMicrotask(() => {
      window.dispatchEvent(new Event("wishlist-updated"));
      window.dispatchEvent(new Event("wishlistUpdated"));
    });
  } catch {
    // ignore storage errors
  }
}

function readCartFromStorage() {
  if (typeof window === "undefined") return [];
  try {
    const raw =
      window.localStorage.getItem(CART_STORAGE_KEY) ||
      window.localStorage.getItem(LEGACY_CART_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed)) return parsed;
    if (parsed && Array.isArray(parsed.items)) return parsed.items;
    return [];
  } catch {
    return [];
  }
}

function writeCartToStorage(items) {
  try {
    const serialized = JSON.stringify(items);
    window.localStorage.setItem(CART_STORAGE_KEY, serialized);
    window.localStorage.setItem(LEGACY_CART_KEY, serialized);
    queueMicrotask(() => {
      window.dispatchEvent(new Event("cart-updated"));
      window.dispatchEvent(new Event("cartUpdated"));
    });
  } catch {
    // ignore storage errors
  }
}

export default function WishlistPage() {
  const [wishlistItems, setWishlistItems] = useState([]);

  useEffect(() => {
    const syncWishlist = () => {
      setWishlistItems(readWishlistFromStorage());
    };

    syncWishlist();
    window.addEventListener("wishlist-updated", syncWishlist);
    window.addEventListener("wishlistUpdated", syncWishlist);
    window.addEventListener("storage", syncWishlist);
    window.addEventListener("focus", syncWishlist);

    return () => {
      window.removeEventListener("wishlist-updated", syncWishlist);
      window.removeEventListener("wishlistUpdated", syncWishlist);
      window.removeEventListener("storage", syncWishlist);
      window.removeEventListener("focus", syncWishlist);
    };
  }, []);

  const handleRemoveItem = (id) => {
    const next = wishlistItems.filter((item) => String(item.id) !== String(id));
    setWishlistItems(next);
    writeWishlistToStorage(next);
  };

  const handleMoveToCart = (item) => {
    const currentCart = readCartFromStorage();
    const idx = currentCart.findIndex(
      (cartItem) => String(cartItem.id) === String(item.id)
    );

    let nextCart;
    if (idx > -1) {
      nextCart = [...currentCart];
      nextCart[idx] = {
        ...nextCart[idx],
        quantity: (Number(nextCart[idx].quantity) || 1) + 1,
      };
    } else {
      nextCart = [...currentCart, { ...item, quantity: 1 }];
    }

    writeCartToStorage(nextCart);
  };

  const handleMoveAllToCart = () => {
    if (wishlistItems.length === 0) return;

    const currentCart = readCartFromStorage();
    const nextCart = [...currentCart];

    wishlistItems.forEach((wishItem) => {
      const idx = nextCart.findIndex(
        (cartItem) => String(cartItem.id) === String(wishItem.id)
      );
      if (idx > -1) {
        nextCart[idx] = {
          ...nextCart[idx],
          quantity: (Number(nextCart[idx].quantity) || 1) + 1,
        };
      } else {
        nextCart.push({ ...wishItem, quantity: 1 });
      }
    });

    writeCartToStorage(nextCart);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
        <h1 className="text-xl sm:text-2xl font-medium text-gray-900">
          Wishlist ({wishlistItems.length})
        </h1>

        {wishlistItems.length > 0 && (
          <button
            type="button"
            onClick={handleMoveAllToCart}
            className="px-6 py-3 rounded border border-gray-400 text-sm font-medium text-gray-900 hover:bg-gray-100 transition"
          >
            Move All To Bag
          </button>
        )}
      </div>

      {wishlistItems.length === 0 ? (
        <div className="border border-gray-200 rounded-md py-16 px-6 text-center bg-white">
          <p className="text-gray-600 mb-5">Your wishlist is currently empty.</p>
          <Link
            href="/shop"
            className="inline-block px-6 py-3 rounded bg-[#DB4444] text-white text-sm font-medium hover:bg-[#c23838] transition"
          >
            Explore Products
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {wishlistItems.map((item) => {
            const oldPriceVal = item.old ?? item.oldPrice;
            const discount =
              oldPriceVal && Number(oldPriceVal) > Number(item.price)
                ? Math.round(
                    ((Number(oldPriceVal) - Number(item.price)) /
                      Number(oldPriceVal)) *
                      100
                  )
                : null;
            const imgSrc = item.img || item.image || "";

            return (
              <div
                key={item.id}
                className="group border border-gray-200 rounded-md bg-white overflow-hidden flex flex-col justify-between hover:shadow-md transition"
              >
                <div>
                  <div className="relative bg-[#F5F5F5] h-56 flex items-center justify-center p-4 overflow-hidden">
                    {discount && (
                      <span className="absolute top-3 left-3 bg-[#DB4444] text-white text-xs font-medium px-2.5 py-1 rounded">
                        -{discount}%
                      </span>
                    )}

                    <button
                      type="button"
                      onClick={() => handleRemoveItem(item.id)}
                      aria-label="Remove from wishlist"
                      className="absolute top-3 right-3 w-8 h-8 rounded-full bg-white text-gray-800 border border-gray-200 flex items-center justify-center hover:bg-[#DB4444] hover:text-white hover:border-[#DB4444] transition text-xs font-bold z-10"
                    >
                      ✕
                    </button>

                    <Link
                      href={`/product/${item.id}`}
                      className="w-full h-full flex items-center justify-center"
                    >
                      {imgSrc && (
                        <img
                          src={imgSrc}
                          alt={item.name}
                          className="max-h-full max-w-full object-contain group-hover:scale-105 transition duration-300"
                        />
                      )}
                    </Link>
                  </div>

                  <button
                    type="button"
                    onClick={() => handleMoveToCart(item)}
                    className="w-full py-2.5 bg-black text-white text-sm font-medium hover:bg-gray-900 transition"
                  >
                    Add To Cart
                  </button>
                </div>

                <div className="p-4 space-y-1.5">
                  <Link
                    href={`/product/${item.id}`}
                    className="block font-medium text-gray-900 hover:text-[#DB4444] line-clamp-1"
                  >
                    {item.name}
                  </Link>

                  <div className="flex items-center gap-2 text-sm">
                    <span className="font-semibold text-[#DB4444]">
                      ${item.price}
                    </span>
                    {oldPriceVal && (
                      <span className="text-gray-400 line-through">
                        ${oldPriceVal}
                      </span>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}