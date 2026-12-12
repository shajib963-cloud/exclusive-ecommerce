"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";

const CART_KEYS = ["exclusive_cart_items", "cart"];

const DEFAULT_CHECKOUT_ITEMS = [
  {
    id: "iphone-18-pro-max-512gb",
    name: "iPhone 18 Pro Max 512GB",
    price: 1899,
    quantity: 1,
    img: "/products/iPhone18Pro.png",
  },
];

function readCartItems() {
  if (typeof window === "undefined") return DEFAULT_CHECKOUT_ITEMS;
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
    return DEFAULT_CHECKOUT_ITEMS;
  } catch {
    return DEFAULT_CHECKOUT_ITEMS;
  }
}

export default function CheckoutPage() {
  const router = useRouter();
  const [cartItems, setCartItems] = useState(DEFAULT_CHECKOUT_ITEMS);

  const [firstName, setFirstName] = useState("");
  const [companyName, setCompanyName] = useState("");
  const [streetAddress, setStreetAddress] = useState("");
  const [apartment, setApartment] = useState("");
  const [townCity, setTownCity] = useState("");
  const [phoneNumber, setPhoneNumber] = useState("");
  const [emailAddress, setEmailAddress] = useState("");
  const [saveInfo, setSaveInfo] = useState(true);

  const [paymentMethod, setPaymentMethod] = useState("cod");
  const [couponCode, setCouponCode] = useState("");
  const [discountAmount, setDiscountAmount] = useState(0);
  const [couponMessage, setCouponMessage] = useState("");
  const [orderPlaced, setOrderPlaced] = useState(false);

  useEffect(() => {
    setCartItems(readCartItems());

    try {
      const savedRaw = window.localStorage.getItem("exclusive_user");
      if (savedRaw) {
        const user = JSON.parse(savedRaw);
        if (user?.first || user?.firstName) {
          setFirstName(user.firstName || user.first || "");
        }
        if (user?.email) {
          setEmailAddress(user.email);
        }
        if (user?.phone) {
          setPhoneNumber(user.phone);
        }
        if (user?.address) {
          setStreetAddress(user.address);
        }
      }
    } catch {
      // ignore storage errors
    }
  }, []);

  const subtotal = useMemo(() => {
    return cartItems.reduce((sum, item) => {
      const price = Number(item?.price) || 0;
      const qty = Number(item?.quantity) || 1;
      return sum + price * qty;
    }, 0);
  }, [cartItems]);

  const total = Math.max(0, subtotal - discountAmount);

  const handleApplyCoupon = (e) => {
    e.preventDefault();
    const code = couponCode.trim().toUpperCase();
    if (!code) {
      setCouponMessage("Please enter a coupon code.");
      return;
    }
    if (code === "EXCLUSIVE10" || code === "SHAJIB963") {
      const off = Math.round(subtotal * 0.1);
      setDiscountAmount(off);
      setCouponMessage(`Coupon ${code} applied! Saved $${off}.`);
    } else {
      setDiscountAmount(0);
      setCouponMessage("Invalid coupon code.");
    }
  };

  const handlePlaceOrder = (e) => {
    e.preventDefault();
    setOrderPlaced(true);

    try {
      window.localStorage.setItem("exclusive_cart_items", JSON.stringify([]));
      window.localStorage.setItem("cart", JSON.stringify([]));
      window.dispatchEvent(new Event("cartUpdated"));
      window.dispatchEvent(new Event("cart-updated"));
    } catch {
      // ignore storage errors
    }
  };

  return (
    <section className="w-full bg-[#F3F3F4] py-12 md:py-16 min-h-screen">
      <div className="max-w-[1170px] mx-auto px-4 sm:px-6 lg:px-0">
        {/* Breadcrumb */}
        <div className="flex items-center gap-2 text-sm text-black/55 mb-12">
          <Link href="/" className="hover:text-black transition">
            Home
          </Link>
          <span>/</span>
          <Link href="/cart" className="hover:text-black transition">
            View Cart
          </Link>
          <span>/</span>
          <span className="text-black font-medium">CheckOut</span>
        </div>

        {orderPlaced ? (
          <div className="bg-white rounded-[4px] border border-black/15 p-8 sm:p-12 text-center max-w-[540px] mx-auto">
            <h2 className="text-2xl font-semibold text-black mb-2">
              Order Placed Successfully!
            </h2>
            <p className="text-sm text-black/70 mb-6">
              Thank you, {firstName || "Shajib963"}. Your order has been received
              with payment method:{" "}
              <span className="font-medium text-black uppercase">
                {paymentMethod === "cod" ? "Cash on delivery" : paymentMethod}
              </span>
              .
            </p>
            <button
              type="button"
              onClick={() => router.push("/")}
              className="px-8 py-3 rounded-[4px] bg-[#DB4444] hover:bg-[#c93838] text-white text-sm font-medium transition cursor-pointer"
            >
              Back to Home
            </button>
          </div>
        ) : (
          <form
            onSubmit={handlePlaceOrder}
            className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-start"
          >
            {/* Left: Billing Details */}
            <div className="bg-white rounded-[4px] border border-black/10 p-6 sm:p-8">
              <h1 className="text-[32px] sm:text-[36px] font-medium tracking-[0.03em] text-black mb-8">
                Billing Details
              </h1>

              <div className="flex flex-col gap-6">
                <div className="flex flex-col gap-2">
                  <label
                    htmlFor="billing-first-name"
                    className="text-[15px] text-black font-medium"
                  >
                    First Name<span className="text-[#DB4444]">*</span>
                  </label>
                  <input
                    id="billing-first-name"
                    type="text"
                    required
                    value={firstName}
                    onChange={(e) => setFirstName(e.target.value)}
                    placeholder="Enter first name"
                    className="w-full h-[50px] px-4 rounded-[4px] bg-[#F5F5F5] border border-black/25 focus:border-black focus:bg-white text-[15px] text-black placeholder:text-black/40 outline-none transition"
                  />
                </div>

                <div className="flex flex-col gap-2">
                  <label
                    htmlFor="billing-company"
                    className="text-[15px] text-black font-medium"
                  >
                    Company Name
                  </label>
                  <input
                    id="billing-company"
                    type="text"
                    value={companyName}
                    onChange={(e) => setCompanyName(e.target.value)}
                    placeholder="Enter company name (optional)"
                    className="w-full h-[50px] px-4 rounded-[4px] bg-[#F5F5F5] border border-black/25 focus:border-black focus:bg-white text-[15px] text-black placeholder:text-black/40 outline-none transition"
                  />
                </div>

                <div className="flex flex-col gap-2">
                  <label
                    htmlFor="billing-street"
                    className="text-[15px] text-black font-medium"
                  >
                    Street Address<span className="text-[#DB4444]">*</span>
                  </label>
                  <input
                    id="billing-street"
                    type="text"
                    required
                    value={streetAddress}
                    onChange={(e) => setStreetAddress(e.target.value)}
                    placeholder="House no, road, area"
                    className="w-full h-[50px] px-4 rounded-[4px] bg-[#F5F5F5] border border-black/25 focus:border-black focus:bg-white text-[15px] text-black placeholder:text-black/40 outline-none transition"
                  />
                </div>

                <div className="flex flex-col gap-2">
                  <label
                    htmlFor="billing-apartment"
                    className="text-[15px] text-black font-medium"
                  >
                    Apartment, floor, etc. (optional)
                  </label>
                  <input
                    id="billing-apartment"
                    type="text"
                    value={apartment}
                    onChange={(e) => setApartment(e.target.value)}
                    placeholder="Apartment, suite, or floor"
                    className="w-full h-[50px] px-4 rounded-[4px] bg-[#F5F5F5] border border-black/25 focus:border-black focus:bg-white text-[15px] text-black placeholder:text-black/40 outline-none transition"
                  />
                </div>

                <div className="flex flex-col gap-2">
                  <label
                    htmlFor="billing-city"
                    className="text-[15px] text-black font-medium"
                  >
                    Town/City<span className="text-[#DB4444]">*</span>
                  </label>
                  <input
                    id="billing-city"
                    type="text"
                    required
                    value={townCity}
                    onChange={(e) => setTownCity(e.target.value)}
                    placeholder="Enter town or city"
                    className="w-full h-[50px] px-4 rounded-[4px] bg-[#F5F5F5] border border-black/25 focus:border-black focus:bg-white text-[15px] text-black placeholder:text-black/40 outline-none transition"
                  />
                </div>

                <div className="flex flex-col gap-2">
                  <label
                    htmlFor="billing-phone"
                    className="text-[15px] text-black font-medium"
                  >
                    Phone Number<span className="text-[#DB4444]">*</span>
                  </label>
                  <input
                    id="billing-phone"
                    type="tel"
                    required
                    value={phoneNumber}
                    onChange={(e) => setPhoneNumber(e.target.value)}
                    placeholder="+8801XXXXXXXXX"
                    className="w-full h-[50px] px-4 rounded-[4px] bg-[#F5F5F5] border border-black/25 focus:border-black focus:bg-white text-[15px] text-black placeholder:text-black/40 outline-none transition"
                  />
                </div>

                <div className="flex flex-col gap-2">
                  <label
                    htmlFor="billing-email"
                    className="text-[15px] text-black font-medium"
                  >
                    Email Address<span className="text-[#DB4444]">*</span>
                  </label>
                  <input
                    id="billing-email"
                    type="email"
                    required
                    value={emailAddress}
                    onChange={(e) => setEmailAddress(e.target.value)}
                    placeholder="shajib963@gmail.com"
                    className="w-full h-[50px] px-4 rounded-[4px] bg-[#F5F5F5] border border-black/25 focus:border-black focus:bg-white text-[15px] text-black placeholder:text-black/40 outline-none transition"
                  />
                </div>

                <label className="flex items-center gap-3 pt-1 text-sm text-black/80 cursor-pointer select-none">
                  <input
                    type="checkbox"
                    checked={saveInfo}
                    onChange={(e) => setSaveInfo(e.target.checked)}
                    className="w-4 h-4 accent-[#DB4444] rounded cursor-pointer"
                  />
                  <span>Save this information for faster check-out next time</span>
                </label>
              </div>
            </div>

            {/* Right: Order Summary, Payment Methods (Bank + bKash + Nagad + COD), Coupon */}
            <div className="w-full max-w-[520px] pt-2 lg:pt-12">
              {/* Items List */}
              <div className="flex flex-col gap-5 mb-7">
                {cartItems.map((item, idx) => {
                  const title = item?.name || item?.title || "Product";
                  const qty = Number(item?.quantity) || 1;
                  const linePrice = (Number(item?.price) || 0) * qty;
                  const imgSrc = item?.img || item?.image || "/products/p1.png";

                  return (
                    <div
                      key={`${item?.id || title}-${idx}`}
                      className="flex items-center justify-between gap-4"
                    >
                      <div className="flex items-center gap-5 min-w-0">
                        <img
                          src={imgSrc}
                          alt={title}
                          className="w-12 h-12 object-contain shrink-0"
                        />
                        <span className="text-[15px] text-black truncate">
                          {title} {qty > 1 ? `× ${qty}` : ""}
                        </span>
                      </div>
                      <span className="text-[15px] text-black font-medium shrink-0">
                        ${linePrice}
                      </span>
                    </div>
                  );
                })}
              </div>

              {/* Totals */}
              <div className="flex items-center justify-between py-4 border-b border-black/20 text-[15px] text-black">
                <span>Subtotal:</span>
                <span>${subtotal}</span>
              </div>

              {discountAmount > 0 && (
                <div className="flex items-center justify-between py-4 border-b border-black/20 text-[15px] text-[#DB4444]">
                  <span>Discount:</span>
                  <span>-${discountAmount}</span>
                </div>
              )}

              <div className="flex items-center justify-between py-4 border-b border-black/20 text-[15px] text-black">
                <span>Shipping:</span>
                <span>Free</span>
              </div>

              <div className="flex items-center justify-between py-4 text-[15px] text-black font-medium">
                <span>Total:</span>
                <span>${total}</span>
              </div>

              {/* Payment Options: Bank (with bKash & Nagad name + logo) & Cash on delivery */}
              <div className="flex flex-col gap-5 mt-5">
                {/* Bank + bKash + Nagad Option */}
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <label className="flex items-center gap-3.5 text-[15px] text-black cursor-pointer select-none">
                    <input
                      type="radio"
                      name="paymentMethod"
                      value="bank"
                      checked={paymentMethod === "bank"}
                      onChange={() => setPaymentMethod("bank")}
                      className="w-5 h-5 accent-black cursor-pointer"
                    />
                    <span>Bank</span>
                  </label>

                  <div className="flex flex-wrap items-center gap-2">
                    {/* bKash Badge (Name + Logo) */}
                    <button
                      type="button"
                      onClick={() => setPaymentMethod("bkash")}
                      className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded border text-xs font-semibold transition cursor-pointer ${
                        paymentMethod === "bkash"
                          ? "border-[#E2136E] bg-[#E2136E]/10 text-[#E2136E]"
                          : "border-black/20 bg-white text-[#E2136E] hover:border-[#E2136E]"
                      }`}
                    >
                      <svg viewBox="0 0 24 24" className="w-4 h-4 shrink-0" fill="none">
                        <polygon points="3,5 14,7 11,15" fill="#E2136E" />
                        <polygon points="14,7 21,11 11,15" fill="#FF3A8C" />
                        <polygon points="11,15 16,20 6,18" fill="#B50A54" />
                      </svg>
                      <span>bKash</span>
                    </button>

                    {/* Nagad Badge (Name + Logo) */}
                    <button
                      type="button"
                      onClick={() => setPaymentMethod("nagad")}
                      className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded border text-xs font-semibold transition cursor-pointer ${
                        paymentMethod === "nagad"
                          ? "border-[#F15A24] bg-[#F15A24]/10 text-[#F15A24]"
                          : "border-black/20 bg-white text-[#F15A24] hover:border-[#F15A24]"
                      }`}
                    >
                      <svg viewBox="0 0 24 24" className="w-4 h-4 shrink-0" fill="none">
                        <circle cx="12" cy="12" r="9.5" fill="#F15A24" />
                        <path
                          d="M8 15.5V8.5l8 7V8.5"
                          stroke="#FFFFFF"
                          strokeWidth="2.2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                      <span>Nagad</span>
                    </button>

                    {/* Card / Bank Logos */}
                    <span className="text-[11px] font-extrabold tracking-wider text-[#1A1F71] px-1">
                      VISA
                    </span>
                    <span className="inline-flex items-center px-1">
                      <span className="w-3.5 h-3.5 rounded-full bg-[#EB001B] inline-block" />
                      <span className="w-3.5 h-3.5 rounded-full bg-[#F79E1B] -ml-1.5 inline-block opacity-90" />
                    </span>
                  </div>
                </div>

                {/* Cash on delivery */}
                <label className="flex items-center gap-3.5 text-[15px] text-black cursor-pointer select-none">
                  <input
                    type="radio"
                    name="paymentMethod"
                    value="cod"
                    checked={paymentMethod === "cod"}
                    onChange={() => setPaymentMethod("cod")}
                    className="w-5 h-5 accent-black cursor-pointer"
                  />
                  <span>Cash on delivery</span>
                </label>
              </div>

              {/* Coupon Row */}
              <div className="mt-7 flex flex-col sm:flex-row items-stretch sm:items-center gap-4">
                <input
                  type="text"
                  value={couponCode}
                  onChange={(e) => setCouponCode(e.target.value)}
                  placeholder="Coupon Code"
                  aria-label="Coupon Code"
                  className="flex-1 h-[50px] px-4 rounded-[4px] bg-white border border-black/40 focus:border-black text-[15px] text-black placeholder:text-black/50 outline-none transition"
                />
                <button
                  type="button"
                  onClick={handleApplyCoupon}
                  className="h-[50px] px-8 rounded-[4px] bg-[#DB4444] hover:bg-[#c93838] text-white text-[15px] font-medium transition shrink-0 cursor-pointer"
                >
                  Apply Coupon
                </button>
              </div>

              {couponMessage && (
                <p className="text-xs text-[#DB4444] font-medium mt-2">
                  {couponMessage}
                </p>
              )}

              {/* Place Order Button */}
              <div className="mt-7">
                <button
                  type="submit"
                  className="h-[52px] px-11 rounded-[4px] bg-[#DB4444] hover:bg-[#c93838] active:scale-[0.99] text-white text-[15px] font-medium transition cursor-pointer"
                >
                  Place Order
                </button>
              </div>
            </div>
          </form>
        )}
      </div>
    </section>
  );
}