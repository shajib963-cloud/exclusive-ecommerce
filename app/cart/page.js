"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";

const CART_KEYS = ["exclusive_cart_items", "cart"];

function readCartFromStorage() {
  if (typeof window === "undefined") return [];
  try {
    for (const key of CART_KEYS) {
      const raw = window.localStorage.getItem(key);
      if (!raw) continue;
      const parsed = JSON.parse(raw);
      const list = Array.isArray(parsed)
        ? parsed
        : parsed && Array.isArray(parsed.items)
        ? parsed.items
        : [];
      if (list.length > 0) return list;
    }
    return [];
  } catch {
    return [];
  }
}

function writeCartToStorage(items) {
  if (typeof window === "undefined") return;
  try {
    const serialized = JSON.stringify(items);
    window.localStorage.setItem("exclusive_cart_items", serialized);
    window.localStorage.setItem("cart", serialized);
    window.dispatchEvent(new Event("cartUpdated"));
    window.dispatchEvent(new Event("cart-updated"));
  } catch {
    // ignore storage errors
  }
}

export default function CartPage() {
  const router = useRouter();
  const [items, setItems] = useState([]);

  useEffect(() => {
    setItems(readCartFromStorage());

    const handleSync = () => setItems(readCartFromStorage());
    window.addEventListener("cartUpdated", handleSync);
    window.addEventListener("cart-updated", handleSync);
    window.addEventListener("storage", handleSync);
    return () => {
      window.removeEventListener("cartUpdated", handleSync);
      window.removeEventListener("cart-updated", handleSync);
      window.removeEventListener("storage", handleSync);
    };
  }, []);

  const updateQuantity = (index, delta) => {
    setItems((prev) => {
      const next = prev
        .map((item, idx) => {
          if (idx !== index) return item;
          const currentQty = Number(item?.quantity) || 1;
          const updatedQty = currentQty + delta;
          if (updatedQty <= 0) return null;
          return { ...item, quantity: updatedQty };
        })
        .filter(Boolean);
      writeCartToStorage(next);
      return next;
    });
  };

  const handleRemove = (index) => {
    setItems((prev) => {
      const next = prev.filter((_, idx) => idx !== index);
      writeCartToStorage(next);
      return next;
    });
  };

  const subtotal = useMemo(() => {
    return items.reduce((sum, item) => {
      const price = Number(item?.price) || 0;
      const qty = Number(item?.quantity) || 1;
      return sum + price * qty;
    }, 0);
  }, [items]);

  return (
    <section className="w-full bg-[#F3F3F4] py-12 md:py-16 min-h-[70vh]">
      <div className="max-w-[1170px] mx-auto px-4 sm:px-6 lg:px-0">
        {/* Breadcrumb */}
        <div className="flex items-center gap-2 text-sm text-black/50 mb-10">
          <Link href="/" className="hover:text-black transition">
            Home
          </Link>
          <span>/</span>
          <span className="text-black font-medium">Cart</span>
        </div>

        {/* Cart Items Table */}
        <div className="bg-white rounded-[4px] border border-black/10 overflow-x-auto">
          <table className="w-full min-w-[680px] text-left border-collapse">
            <thead>
              <tr className="border-b border-black/10 text-[15px] text-black font-normal">
                <th className="py-5 px-6 font-normal">Product</th>
                <th className="py-5 px-6 font-normal">Price</th>
                <th className="py-5 px-6 font-normal">Quantity</th>
                <th className="py-5 px-6 font-normal">Subtotal</th>
                <th className="py-5 px-6 font-normal text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-black/10 text-[15px] text-black">
              {items.length > 0 ? (
                items.map((item, idx) => {
                  const qty = Number(item?.quantity) || 1;
                  const price = Number(item?.price) || 0;
                  const lineSubtotal = price * qty;
                  const title = item?.name || item?.title || "Product";
                  const imgSrc = item?.img || item?.image || "/products/p1.png";

                  return (
                    <tr key={`${item?.id || title}-${idx}`}>
                      <td className="py-5 px-6">
                        <div className="flex items-center gap-4">
                          <img
                            src={imgSrc}
                            alt={title}
                            className="w-12 h-12 object-contain shrink-0"
                          />
                          <span className="font-normal text-black">{title}</span>
                        </div>
                      </td>
                      <td className="py-5 px-6">${price}</td>
                      <td className="py-5 px-6">
                        <div className="inline-flex items-center gap-4 px-3 py-1.5 rounded border border-black/25 text-sm">
                          <button
                            type="button"
                            onClick={() => updateQuantity(idx, -1)}
                            aria-label="Decrease quantity"
                            className="text-black/70 hover:text-[#DB4444] transition cursor-pointer px-1"
                          >
                            -
                          </button>
                          <span className="min-w-[16px] text-center font-medium">
                            {qty}
                          </span>
                          <button
                            type="button"
                            onClick={() => updateQuantity(idx, 1)}
                            aria-label="Increase quantity"
                            className="text-black/70 hover:text-[#DB4444] transition cursor-pointer px-1"
                          >
                            +
                          </button>
                        </div>
                      </td>
                      <td className="py-5 px-6 font-medium">${lineSubtotal}</td>
                      <td className="py-5 px-6 text-right">
                        <button
                          type="button"
                          onClick={() => handleRemove(idx)}
                          className="px-4 py-1.5 rounded border border-[#DB4444]/60 text-[#DB4444] hover:bg-[#DB4444] hover:text-white text-sm transition cursor-pointer"
                        >
                          Remove
                        </button>
                      </td>
                    </tr>
                  );
                })
              ) : (
                <tr>
                  <td colSpan={5} className="py-12 text-center text-black/60">
                    Your cart is currently empty.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        {/* Bottom Actions + Cart Total Box */}
        <div className="mt-8 flex flex-col lg:flex-row items-start justify-between gap-10">
          <Link
            href="/shop"
            className="inline-flex items-center justify-center px-10 py-3.5 rounded-[4px] border border-black/35 bg-white text-black text-[15px] hover:border-black transition"
          >
            Return To Shop
          </Link>

          <div className="w-full lg:w-[440px] bg-white rounded-[4px] border border-black/40 p-6 sm:p-7">
            <h2 className="text-[20px] font-medium text-black mb-5">
              Cart Total
            </h2>

            <div className="flex items-center justify-between py-3.5 border-b border-black/15 text-[15px] text-black">
              <span>Subtotal:</span>
              <span>${subtotal}</span>
            </div>

            <div className="flex items-center justify-between py-3.5 border-b border-black/15 text-[15px] text-black">
              <span>Shipping:</span>
              <span>Free</span>
            </div>

            <div className="flex items-center justify-between py-4 text-[15px] text-black font-normal">
              <span>Total:</span>
              <span>${subtotal}</span>
            </div>

            <div className="mt-3 flex justify-center">
              <button
                type="button"
                onClick={() => router.push("/checkout")}
                className="w-full sm:w-auto px-10 py-3.5 rounded-[4px] bg-[#DB4444] hover:bg-[#c93838] active:scale-[0.99] text-white text-[15px] font-medium transition cursor-pointer"
              >
                Proceed to checkout
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}