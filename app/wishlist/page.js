"use client";
import { useDispatch, useSelector } from "react-redux";
import Link from "next/link";
import { removeWish, clearWish, addToCart } from "@/store";
import { Trash, Eye, Stars } from "@/components/Icons";
import Img from "@/components/Img";
import { products } from "@/data/products";
import ProductCard from "@/components/ProductCard";

const seed = [products[5], products[6], products[14], products[15]];

export default function Wishlist() {
  const dispatch = useDispatch();
  const stored = useSelector((s) => s.wishlist.items);
  const items = stored.length ? stored : seed;
  const moveAll = () => { items.forEach((p) => dispatch(addToCart({ id: p.id, name: p.name, price: p.price, emoji: p.emoji }))); dispatch(clearWish()); };
  return (
    <div className="wrap pt-16 pb-10">
      <div className="flex justify-between items-center mb-14">
        <h1 className="text-xl">Wishlist ({items.length})</h1>
        <button className="btn-outline !px-12 !py-4 font-medium" onClick={moveAll}>Move All To Bag</button>
      </div>
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
        {items.map((p) => (
          <div key={p.id}>
            <div className="relative bg-soft rounded h-[250px] flex items-center justify-center">
              {p.off && <span className="absolute left-3 top-3 bg-brand text-white text-xs px-3 py-1 rounded">-35%</span>}
              <button onClick={() => dispatch(removeWish(p.id))} className="absolute right-3 top-3 bg-white rounded-full w-8 h-8 flex items-center justify-center"><Trash s={18} /></button>
              <Img emoji={p.emoji} />
              <button onClick={() => dispatch(addToCart({ id: p.id, name: p.name, price: p.price, emoji: p.emoji }))} className="absolute bottom-0 inset-x-0 bg-black text-white py-2.5">🛒 Add To Cart</button>
            </div>
            <h3 className="font-medium mt-4">{p.name}</h3>
            <div className="flex gap-3 mt-2"><span className="text-brand">${p.price}</span>{p.old && <span className="line-through text-black/50">${p.old}</span>}</div>
          </div>
        ))}
      </div>
      <div className="flex justify-between items-center mt-24 mb-10">
        <div className="flex items-center gap-4"><span className="w-5 h-10 bg-brand rounded" /><span className="text-xl">Just For You</span></div>
        <Link href="/shop" className="btn-outline !px-12 !py-4 font-medium">See All</Link>
      </div>
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
        {[products[10], products[2], { ...products[14], isNew: true, name: "HAVIT HV-G92 Gamepad", price: 560, emoji: "🎮" }, { ...products[1], price: 200, old: null, off: null }].map((p, i) => <ProductCard key={i} p={{ ...p, id: p.id }} alwaysCart />)}
      </div>
    </div>
  );
}
