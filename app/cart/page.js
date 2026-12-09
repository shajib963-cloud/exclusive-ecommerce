"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import {
  getCartItems,
  removeFromCartStorage,
  updateCartItemQty,
} from "@/lib/cart";

export default function CartPage() {
  const [items, setItems] = useState([]);

  const loadItems = () => {
    setItems(getCartItems());
  };

  useEffect(() => {
    loadItems();
    window.addEventListener("cartUpdated", loadItems);
    window.addEventListener("storage", loadItems);
    return () => {
      window.removeEventListener("cartUpdated", loadItems);
      window.removeEventListener("storage", loadItems);
    };
  }, []);

  const subtotal = items.reduce(
    (sum, item) => sum + (Number(item.price) || 0) * (Number(item.qty) || 1),
    0
  );

  return (
    <div className="wrap py-12">
      <div className="flex items-center gap-2 text-sm text-black/65 mb-8">
        <Link href="/" className="hover:text-black">
          Home
        </Link>
        <span>/</span>
        <span className="text-black font-medium">Cart</span>
      </div>

      {items.length === 0 ? (
        <div className="border border-black/15 rounded-lg p-12 text-center bg-white">
          <p className="text-lg font-medium mb-4">Your cart is currently empty.</p>
          <Link href="/shop" className="btn-red inline-block">
            Return To Shop
          </Link>
        </div>
      ) : (
        <div className="space-y-8">
          <div className="overflow-x-auto border border-black/15 rounded-lg bg-white">
            <table className="w-full text-left border-collapse text-sm">
              <thead>
                <tr className="border-b border-black/15 bg-[#F5F5F5]">
                  <th className="py-4 px-6 font-medium">Product</th>
                  <th className="py-4 px-6 font-medium">Price</th>
                  <th className="py-4 px-6 font-medium">Quantity</th>
                  <th className="py-4 px-6 font-medium">Subtotal</th>
                  <th className="py-4 px-6 font-medium text-right">Action</th>
                </tr>
              </thead>
              <tbody>
                {items.map((item) => {
                  const qty = Number(item.qty) || 1;
                  const price = Number(item.price) || 0;
                  return (
                    <tr key={item.id} className="border-b border-black/10 last:border-none">
                      <td className="py-4 px-6">
                        <div className="flex items-center gap-4">
                          <img
                            src={item.img || "/products/p1.png"}
                            alt={item.name}
                            className="w-14 h-14 object-contain bg-[#F5F5F5] rounded p-1.5 shrink-0"
                          />
                          <span className="font-medium text-black">{item.name}</span>
                        </div>
                      </td>
                      <td className="py-4 px-6">${price}</td>
                      <td className="py-4 px-6">
                        <div className="inline-flex items-center border border-black/25 rounded">
                          <button
                            type="button"
                            onClick={() => updateCartItemQty(item.id, qty - 1)}
                            className="px-2.5 py-1 hover:bg-black/5"
                          >
                            -
                          </button>
                          <span className="px-3 py-1 font-medium">{qty}</span>
                          <button
                            type="button"
                            onClick={() => updateCartItemQty(item.id, qty + 1)}
                            className="px-2.5 py-1 hover:bg-black/5"
                          >
                            +
                          </button>
                        </div>
                      </td>
                      <td className="py-4 px-6 font-medium">${price * qty}</td>
                      <td className="py-4 px-6 text-right">
                        <button
                          type="button"
                          onClick={() => removeFromCartStorage(item.id)}
                          className="text-xs px-3 py-1.5 rounded border border-[#DB4444] text-[#DB4444] hover:bg-[#DB4444] hover:text-white transition"
                        >
                          Remove
                        </button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-4">
            <Link
              href="/shop"
              className="px-6 py-3 rounded border border-black/30 text-sm font-medium hover:border-black transition"
            >
              Return To Shop
            </Link>

            <div className="w-full sm:w-[360px] border border-black/25 rounded-lg p-6 bg-white space-y-4">
              <h2 className="text-lg font-semibold">Cart Total</h2>
              <div className="flex justify-between text-sm pb-3 border-b border-black/15">
                <span>Subtotal:</span>
                <span>${subtotal}</span>
              </div>
              <div className="flex justify-between text-sm pb-3 border-b border-black/15">
                <span>Shipping:</span>
                <span>Free</span>
              </div>
              <div className="flex justify-between text-base font-semibold">
                <span>Total:</span>
                <span>${subtotal}</span>
              </div>
              <Link
                href="/checkout"
                className="btn-red w-full block text-center py-3 rounded text-sm"
              >
                Proceed to checkout
              </Link>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}