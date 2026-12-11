"use client";

import React, { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";

const CART_STORAGE_KEY = "exclusive_cart_items";
const LEGACY_CART_KEY = "cart";

function readCartItems() {
  try {
    const raw =
      window.localStorage.getItem(CART_STORAGE_KEY) ||
      window.localStorage.getItem(LEGACY_CART_KEY);
    const parsed = raw ? JSON.parse(raw) : [];
    if (Array.isArray(parsed)) return parsed;
    if (parsed && Array.isArray(parsed.items)) return parsed.items;
    return [];
  } catch {
    return [];
  }
}

function PaymentBadges() {
  return (
    <div className="flex flex-wrap items-center gap-2">
      <span className="px-2 py-0.5 rounded border border-gray-200 bg-white text-[11px] font-extrabold italic tracking-wider text-[#1A1F71] leading-none">
        VISA
      </span>

      <span className="inline-flex items-center px-1.5 py-1 rounded border border-gray-200 bg-white leading-none">
        <span className="w-3.5 h-3.5 rounded-full bg-[#EB001B] inline-block" />
        <span className="w-3.5 h-3.5 rounded-full bg-[#F79E1B] -ml-1.5 inline-block opacity-90" />
      </span>

      <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded border border-gray-200 bg-white leading-none">
        <span className="inline-flex items-center">
          <span className="w-3 h-3 rounded-full bg-[#EB001B] inline-block" />
          <span className="w-3 h-3 rounded-full bg-[#0099DF] -ml-1 inline-block opacity-90" />
        </span>
        <span className="text-[10px] font-bold lowercase text-gray-800">
          maestro
        </span>
      </span>

      <span className="px-2 py-0.5 rounded border border-gray-200 bg-white text-[11px] font-extrabold italic tracking-tight leading-none">
        <span className="text-[#003087]">Pay</span>
        <span className="text-[#0079C1]">Pal</span>
      </span>

      <span className="px-1.5 py-0.5 rounded bg-[#2E77BC] text-white text-[9px] font-extrabold leading-tight text-center">
        AM
        <br />
        EX
      </span>

      <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded border border-gray-200 bg-white text-[10px] font-bold leading-none">
        <span className="text-gray-800">Alipay</span>
        <span className="text-[#1677FF] font-black">+</span>
      </span>

      <span className="px-2 py-1 rounded bg-[#FFB3C7] text-gray-950 text-[10px] font-extrabold tracking-tight leading-none">
        Klarna.
      </span>
    </div>
  );
}

export default function CheckoutPage() {
  const router = useRouter();
  const [cartItems, setCartItems] = useState([]);
  const [paymentMethod, setPaymentMethod] = useState("cod");
  const [coupon, setCoupon] = useState("");
  const [discountAmount, setDiscountAmount] = useState(0);
  const [couponMessage, setCouponMessage] = useState("");
  const [orderPlaced, setOrderPlaced] = useState(false);

  const [formData, setFormData] = useState({
    firstName: "",
    companyName: "",
    streetAddress: "",
    apartment: "",
    townCity: "",
    phone: "",
    email: "",
  });

  useEffect(() => {
    const syncCart = () => {
      setCartItems(readCartItems());
    };

    syncCart();
    window.addEventListener("cart-updated", syncCart);
    window.addEventListener("storage", syncCart);

    return () => {
      window.removeEventListener("cart-updated", syncCart);
      window.removeEventListener("storage", syncCart);
    };
  }, []);

  const subtotal = useMemo(() => {
    return cartItems.reduce((sum, item) => {
      const price = Number(item.price) || 0;
      const qty = Number(item.quantity) || 1;
      return sum + price * qty;
    }, 0);
  }, [cartItems]);

  const total = Math.max(0, subtotal - discountAmount);

  const handleApplyCoupon = (e) => {
    e.preventDefault();
    const code = coupon.trim().toUpperCase();
    if (!code) {
      setDiscountAmount(0);
      setCouponMessage("");
      return;
    }
    if (code === "SAVE10") {
      const disc = Math.round(subtotal * 0.1);
      setDiscountAmount(disc);
      setCouponMessage("10% discount applied.");
    } else {
      setDiscountAmount(0);
      setCouponMessage("Invalid coupon code.");
    }
  };

  const handlePlaceOrder = (e) => {
    e.preventDefault();
    if (cartItems.length === 0) return;

    try {
      window.localStorage.removeItem(CART_STORAGE_KEY);
      window.localStorage.removeItem(LEGACY_CART_KEY);
      queueMicrotask(() => {
        window.dispatchEvent(new Event("cart-updated"));
      });
    } catch {
      // ignore storage errors
    }

    setCartItems([]);
    setOrderPlaced(true);
  };

  if (orderPlaced) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-16 text-center">
        <h1 className="text-3xl font-bold text-gray-900 mb-3">
          Order Placed Successfully
        </h1>
        <p className="text-gray-600 mb-6">
          Thank you for your order. Your items are being processed.
        </p>
        <button
          type="button"
          onClick={() => router.push("/shop")}
          className="px-6 py-3 rounded bg-[#DB4444] text-white text-sm font-medium hover:bg-[#c23838] transition"
        >
          Continue Shopping
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <div className="text-sm text-gray-500 mb-8 flex flex-wrap items-center gap-2">
        <Link href="/" className="hover:text-black">
          Home
        </Link>
        <span>/</span>
        <Link href="/cart" className="hover:text-black">
          View Cart
        </Link>
        <span>/</span>
        <span className="text-gray-900 font-medium">CheckOut</span>
      </div>

      <h1 className="text-3xl font-bold text-gray-900 mb-8">Billing Details</h1>

      <form
        onSubmit={handlePlaceOrder}
        className="grid grid-cols-1 lg:grid-cols-12 gap-10"
      >
        <div className="lg:col-span-6 space-y-5">
          <div>
            <label className="block text-sm text-gray-600 mb-1.5">
              First Name<span className="text-[#DB4444]">*</span>
            </label>
            <input
              type="text"
              required
              value={formData.firstName}
              onChange={(e) =>
                setFormData({ ...formData, firstName: e.target.value })
              }
              className="w-full h-12 px-4 rounded bg-gray-100 border border-transparent focus:border-gray-300 focus:bg-white outline-none text-sm"
            />
          </div>

          <div>
            <label className="block text-sm text-gray-600 mb-1.5">
              Company Name
            </label>
            <input
              type="text"
              value={formData.companyName}
              onChange={(e) =>
                setFormData({ ...formData, companyName: e.target.value })
              }
              className="w-full h-12 px-4 rounded bg-gray-100 border border-transparent focus:border-gray-300 focus:bg-white outline-none text-sm"
            />
          </div>

          <div>
            <label className="block text-sm text-gray-600 mb-1.5">
              Street Address<span className="text-[#DB4444]">*</span>
            </label>
            <input
              type="text"
              required
              value={formData.streetAddress}
              onChange={(e) =>
                setFormData({ ...formData, streetAddress: e.target.value })
              }
              className="w-full h-12 px-4 rounded bg-gray-100 border border-transparent focus:border-gray-300 focus:bg-white outline-none text-sm"
            />
          </div>

          <div>
            <label className="block text-sm text-gray-600 mb-1.5">
              Apartment, floor, etc. (optional)
            </label>
            <input
              type="text"
              value={formData.apartment}
              onChange={(e) =>
                setFormData({ ...formData, apartment: e.target.value })
              }
              className="w-full h-12 px-4 rounded bg-gray-100 border border-transparent focus:border-gray-300 focus:bg-white outline-none text-sm"
            />
          </div>

          <div>
            <label className="block text-sm text-gray-600 mb-1.5">
              Town/City<span className="text-[#DB4444]">*</span>
            </label>
            <input
              type="text"
              required
              value={formData.townCity}
              onChange={(e) =>
                setFormData({ ...formData, townCity: e.target.value })
              }
              className="w-full h-12 px-4 rounded bg-gray-100 border border-transparent focus:border-gray-300 focus:bg-white outline-none text-sm"
            />
          </div>

          <div>
            <label className="block text-sm text-gray-600 mb-1.5">
              Phone Number<span className="text-[#DB4444]">*</span>
            </label>
            <input
              type="tel"
              required
              value={formData.phone}
              onChange={(e) =>
                setFormData({ ...formData, phone: e.target.value })
              }
              className="w-full h-12 px-4 rounded bg-gray-100 border border-transparent focus:border-gray-300 focus:bg-white outline-none text-sm"
            />
          </div>

          <div>
            <label className="block text-sm text-gray-600 mb-1.5">
              Email Address<span className="text-[#DB4444]">*</span>
            </label>
            <input
              type="email"
              required
              value={formData.email}
              onChange={(e) =>
                setFormData({ ...formData, email: e.target.value })
              }
              className="w-full h-12 px-4 rounded bg-gray-100 border border-transparent focus:border-gray-300 focus:bg-white outline-none text-sm"
            />
          </div>
        </div>

        <div className="lg:col-span-6 lg:pl-8">
          <div className="space-y-4 mb-6">
            {cartItems.length === 0 ? (
              <div className="py-8 text-center border border-gray-200 rounded">
                <p className="text-sm text-gray-500 mb-3">
                  Your cart is empty.
                </p>
                <Link
                  href="/shop"
                  className="text-sm font-medium text-[#DB4444] hover:underline"
                >
                  Go to Shop
                </Link>
              </div>
            ) : (
              cartItems.map((item, idx) => {
                const qty = Number(item.quantity) || 1;
                const price = Number(item.price) || 0;
                const lineTotal = price * qty;
                const imgSrc = item.img || item.image || "";

                return (
                  <div
                    key={`${item.id}-${idx}`}
                    className="flex items-center justify-between gap-4 py-1"
                  >
                    <div className="flex items-center gap-4 min-w-0">
                      {imgSrc && (
                        <img
                          src={imgSrc}
                          alt={item.name}
                          className="w-12 h-12 object-contain rounded bg-gray-50 p-1 shrink-0"
                        />
                      )}
                      <span className="text-sm text-gray-900 truncate">
                        {item.name}
                        {qty > 1 ? ` x${qty}` : ""}
                      </span>
                    </div>
                    <span className="text-sm font-medium text-gray-900 shrink-0">
                      ${lineTotal}
                    </span>
                  </div>
                );
              })
            )}
          </div>

          <div className="space-y-3 border-t border-gray-200 pt-4 text-sm">
            <div className="flex items-center justify-between py-2 border-b border-gray-200">
              <span className="text-gray-700">Subtotal:</span>
              <span className="font-medium text-gray-900">${subtotal}</span>
            </div>

            {discountAmount > 0 && (
              <div className="flex items-center justify-between py-2 border-b border-gray-200 text-emerald-700">
                <span>Discount:</span>
                <span>-${discountAmount}</span>
              </div>
            )}

            <div className="flex items-center justify-between py-2 border-b border-gray-200">
              <span className="text-gray-700">Shipping:</span>
              <span className="text-gray-900">Free</span>
            </div>

            <div className="flex items-center justify-between py-2">
              <span className="text-gray-900 font-medium">Total:</span>
              <span className="font-semibold text-gray-900">${total}</span>
            </div>
          </div>

          <div className="mt-6 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <label className="flex items-center gap-3 cursor-pointer text-sm text-gray-900">
                <input
                  type="radio"
                  name="payment"
                  value="bank"
                  checked={paymentMethod === "bank"}
                  onChange={() => setPaymentMethod("bank")}
                  className="w-4 h-4 accent-black"
                />
                <span>Bank</span>
              </label>

              <PaymentBadges />
            </div>

            <label className="flex items-center gap-3 cursor-pointer text-sm text-gray-900">
              <input
                type="radio"
                name="payment"
                value="cod"
                checked={paymentMethod === "cod"}
                onChange={() => setPaymentMethod("cod")}
                className="w-4 h-4 accent-black"
              />
              <span>Cash on delivery</span>
            </label>
          </div>

          <div className="mt-6 flex flex-col sm:flex-row gap-3">
            <input
              type="text"
              placeholder="Coupon Code"
              value={coupon}
              onChange={(e) => setCoupon(e.target.value)}
              className="flex-1 h-12 px-4 rounded border border-gray-400 text-sm outline-none focus:border-black"
            />
            <button
              type="button"
              onClick={handleApplyCoupon}
              className="h-12 px-6 rounded bg-[#DB4444] text-white text-sm font-medium hover:bg-[#c23838] transition shrink-0"
            >
              Apply Coupon
            </button>
          </div>

          {couponMessage && (
            <p className="mt-2 text-xs text-gray-600">{couponMessage}</p>
          )}

          <div className="mt-6">
            <button
              type="submit"
              disabled={cartItems.length === 0}
              className="h-12 px-8 rounded bg-[#DB4444] text-white text-sm font-medium hover:bg-[#c23838] disabled:opacity-40 disabled:cursor-not-allowed transition"
            >
              Place Order
            </button>
          </div>
        </div>
      </form>
    </div>
  );
}