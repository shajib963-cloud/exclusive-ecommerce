"use client";
import { useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import Breadcrumb from "@/components/Breadcrumb";
import Img from "@/components/Img";
import { applyCoupon } from "@/store";

const fields = [["First Name", true], ["Company Name"], ["Street Address", true], ["Apartment, floor, etc. (optional)"], ["Town/City", true], ["Phone Number", true], ["Email Address", true]];

export default function Checkout() {
  const dispatch = useDispatch();
  const items = useSelector((s) => s.cart.items);
  const total = items.reduce((a, i) => a + i.price * i.qty, 0);
  const [pay, setPay] = useState("cod");
  const [code, setCode] = useState("");
  const [save, setSave] = useState(true);
  const [done, setDone] = useState(false);
  return (
    <div className="wrap pb-24">
      <Breadcrumb items={[{ label: "Account", href: "/account" }, { label: "My Account", href: "/account" }, { label: "Product", href: "/shop" }, { label: "View Cart", href: "/cart" }, { label: "CheckOut" }]} />
      <h1 className="text-4xl font-medium tracking-wider mb-10">Billing Details</h1>
      <div className="grid lg:grid-cols-2 gap-20">
        <form className="flex flex-col gap-6 max-w-[470px]" onSubmit={(e) => e.preventDefault()}>
          {fields.map(([l, req]) => (
            <label key={l} className="flex flex-col gap-2 text-black/40">{l}{req && <span className="text-brand inline">*</span>}
              <input required={!!req} className="input-soft" />
            </label>
          ))}
          <label className="flex items-center gap-4 cursor-pointer text-black"><input type="checkbox" checked={save} onChange={() => setSave(!save)} className="w-6 h-6 accent-[#DB4444]" />Save this information for faster check-out next time</label>
        </form>
        <div className="max-w-[527px]">
          {items.map((i) => (<div key={i.id} className="flex items-center justify-between mb-6"><div className="flex items-center gap-5"><Img emoji={i.emoji} src={i.img} className="!text-4xl w-14 h-14" />{i.name}</div><span>${i.price * i.qty}</span></div>))}
          {[["Subtotal:", `$${total}`], ["Shipping:", "Free"]].map(([a, b]) => (<div key={a} className="flex justify-between border-b border-black/40 py-4"><span>{a}</span><span>{b}</span></div>))}
          <div className="flex justify-between py-4"><span>Total:</span><span>${total}</span></div>
          <div className="flex flex-col gap-6 my-4">
            <label className="flex items-center justify-between cursor-pointer"><span className="flex items-center gap-4"><input type="radio" name="p" checked={pay === "bank"} onChange={() => setPay("bank")} className="w-6 h-6 accent-black" />Bank</span><span className="text-xs font-bold text-blue-700 flex gap-2"><i className="text-pink-600">bKash</i>VISA<i className="text-orange-500">●●</i><i className="text-orange-600">নগদ</i></span></label>
            <label className="flex items-center gap-4 cursor-pointer"><input type="radio" name="p" checked={pay === "cod"} onChange={() => setPay("cod")} className="w-6 h-6 accent-black" />Cash on delivery</label>
          </div>
          <div className="flex gap-4 mt-6 flex-wrap">
            <input value={code} onChange={(e) => setCode(e.target.value)} placeholder="Coupon Code" className="border border-black/50 rounded px-6 py-4 w-64 outline-none" />
            <button className="btn-red" onClick={() => dispatch(applyCoupon(code))}>Apply Coupon</button>
          </div>
          <button className="btn-red mt-8" onClick={() => setDone(true)}>Place Order</button>
          {done && <p className="mt-4 text-green-600">Order placed successfully! ({pay === "cod" ? "Cash on delivery" : "Bank"})</p>}
        </div>
      </div>
    </div>
  );
}
