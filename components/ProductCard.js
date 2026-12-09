"use client";
import Link from "next/link";
import { useState } from "react";
import { addToCartStorage } from "@/lib/cart";

export default function ProductCard({ p, colors = false }) {
  const [liked, setLiked] = useState(false);
  const [selectedColor, setSelectedColor] = useState(0);
  const [added, setAdded] = useState(false);

  if (!p) return null;

  const productHref = `/product/${p.id}`;
  const imgSrc = p.img || "/products/p1.png";
  const rating = Number(p.rating) || 5;
  const reviews = p.reviews ?? 65;

  const discountLabel =
    p.badge ||
    (p.oldPrice && Number(p.oldPrice) > Number(p.price)
      ? `-${Math.round(((Number(p.oldPrice) - Number(p.price)) / Number(p.oldPrice)) * 100)}%`
      : null);

  const handleAddToCart = (e) => {
    e.preventDefault();
    e.stopPropagation();

    addToCartStorage(
      {
        id: p.id,
        name: p.name,
        price: p.price,
        img: imgSrc,
      },
      1
    );

    setAdded(true);
    setTimeout(() => setAdded(false), 1200);
  };

  return (
    <div className="group flex flex-col">
      <div className="relative bg-[#F5F5F5] rounded h-[250px] flex items-center justify-center p-6 overflow-hidden">
        {discountLabel && (
          <span
            className={`absolute top-3 left-3 text-white text-xs px-3 py-1 rounded z-10 ${
              discountLabel === "New" || discountLabel === "NEW"
                ? "bg-[#00FF66] text-black font-medium"
                : "bg-[#DB4444]"
            }`}
          >
            {discountLabel}
          </span>
        )}

        <div className="absolute top-3 right-3 flex flex-col gap-2 z-10">
          <button
            type="button"
            aria-label="Add to wishlist"
            onClick={(e) => {
              e.preventDefault();
              e.stopPropagation();
              setLiked((prev) => !prev);
            }}
            className={`w-8 h-8 rounded-full bg-white flex items-center justify-center shadow-sm transition ${
              liked ? "text-[#DB4444]" : "text-black hover:bg-[#DB4444] hover:text-white"
            }`}
          >
            <svg
              viewBox="0 0 24 24"
              className="w-4 h-4"
              fill={liked ? "currentColor" : "none"}
              stroke="currentColor"
              strokeWidth="1.8"
            >
              <path
                d="M12 20.5s-7.5-4.7-9.5-9.6C1.1 7.6 3.5 4.5 7 4.5c2 0 3.7 1 5 2.5 1.3-1.5 3-2.5 5-2.5 3.5 0 5.9 3.1 4.5 6.4-2 4.9-9.5 9.6-9.5 9.6Z"
                strokeLinejoin="round"
              />
            </svg>
          </button>

          <Link
            href={productHref}
            aria-label={`View ${p.name}`}
            className="w-8 h-8 rounded-full bg-white text-black flex items-center justify-center shadow-sm hover:bg-[#DB4444] hover:text-white transition"
          >
            <svg
              viewBox="0 0 24 24"
              className="w-4 h-4"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
            >
              <path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7-10-7-10-7Z" />
              <circle cx="12" cy="12" r="3" />
            </svg>
          </Link>
        </div>

        <Link
          href={productHref}
          className="w-full h-full flex items-center justify-center"
        >
          <img
            src={imgSrc}
            alt={p.name}
            className="max-h-[180px] w-auto object-contain group-hover:scale-105 transition duration-300"
          />
        </Link>

        <button
          type="button"
          onClick={handleAddToCart}
          className={`absolute bottom-0 inset-x-0 text-white text-sm font-medium py-2.5 text-center transition duration-200 ${
            added
              ? "bg-[#DB4444] opacity-100 translate-y-0"
              : "bg-black hover:bg-[#DB4444] opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0"
          }`}
        >
          {added ? "Added To Cart" : "Add To Cart"}
        </button>
      </div>

      <div className="pt-4 flex flex-col gap-1.5">
        <Link
          href={productHref}
          className="font-medium text-base text-black hover:text-[#DB4444] transition line-clamp-1"
        >
          {p.name}
        </Link>

        <div className="flex items-center gap-3 text-sm font-medium">
          <span className="text-[#DB4444]">${p.price}</span>
          {p.oldPrice && (
            <span className="line-through text-black/50">${p.oldPrice}</span>
          )}
        </div>

        <div className="flex items-center gap-2 text-xs">
          <div className="flex items-center text-[#FFAD33]">
            {[1, 2, 3, 4, 5].map((star) => (
              <span key={star}>{star <= rating ? "★" : "☆"}</span>
            ))}
          </div>
          <span className="text-black/50 font-medium">({reviews})</span>
        </div>

        {colors && (
          <div className="flex items-center gap-2 mt-1">
            {["#FB1314", "#DB4444"].map((hex, idx) => (
              <button
                key={idx}
                type="button"
                aria-label="Select color"
                onClick={() => setSelectedColor(idx)}
                style={{ backgroundColor: hex }}
                className={`w-4 h-4 rounded-full ${
                  selectedColor === idx ? "ring-2 ring-offset-1 ring-black" : ""
                }`}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}