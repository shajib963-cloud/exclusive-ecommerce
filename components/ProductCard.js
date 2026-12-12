"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { addToCartStorage } from "@/lib/cart";

const WISHLIST_STORAGE_KEY = "exclusive_wishlist_items";
const SECONDARY_WISHLIST_KEY = "exclusive_wishlist";
const LEGACY_WISHLIST_KEY = "wishlist";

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
  if (typeof window === "undefined") return;
  try {
    const serialized = JSON.stringify(items);
    window.localStorage.setItem(WISHLIST_STORAGE_KEY, serialized);
    window.localStorage.setItem(SECONDARY_WISHLIST_KEY, serialized);
    window.localStorage.setItem(LEGACY_WISHLIST_KEY, serialized);
    queueMicrotask(() => {
      window.dispatchEvent(new Event("wishlist-updated"));
      window.dispatchEvent(new Event("wishlistUpdated"));
    });
  } catch (error) {
    console.error("Failed to update wishlist in localStorage:", error);
  }
}

export default function ProductCard({ p, colors = false }) {
  const [liked, setLiked] = useState(false);
  const [selectedColor, setSelectedColor] = useState(0);
  const [added, setAdded] = useState(false);

  const productId = p?.id;
  const imgSrc = p?.img || "/products/p1.png";

  useEffect(() => {
    if (productId === undefined) return;

    const syncLikedState = () => {
      const currentList = readWishlistFromStorage();
      setLiked(
        currentList.some((item) => String(item?.id) === String(productId))
      );
    };

    syncLikedState();
    window.addEventListener("wishlist-updated", syncLikedState);
    window.addEventListener("wishlistUpdated", syncLikedState);
    window.addEventListener("storage", syncLikedState);
    return () => {
      window.removeEventListener("wishlist-updated", syncLikedState);
      window.removeEventListener("wishlistUpdated", syncLikedState);
      window.removeEventListener("storage", syncLikedState);
    };
  }, [productId]);

  if (!p) return null;

  const productHref = `/product/${p.id}`;
  const rating = Number(p.rating) || 5;
  const reviews = p.reviews ?? 65;

  const discountLabel =
    p.badge ||
    (p.oldPrice && Number(p.oldPrice) > Number(p.price)
      ? `-${Math.round(
          ((Number(p.oldPrice) - Number(p.price)) / Number(p.oldPrice)) * 100
        )}%`
      : null);

  const handleToggleWishlist = (e) => {
    e.preventDefault();
    e.stopPropagation();

    const currentList = readWishlistFromStorage();
    const exists = currentList.some(
      (item) => String(item?.id) === String(p.id)
    );

    const oldVal = p.old ?? p.oldPrice ?? null;

    const updatedList = exists
      ? currentList.filter((item) => String(item?.id) !== String(p.id))
      : [
          ...currentList,
          {
            id: p.id,
            name: p.name,
            price: p.price,
            old: oldVal,
            oldPrice: oldVal,
            img: imgSrc,
            rating,
            reviews,
          },
        ];

    writeWishlistToStorage(updatedList);
    setLiked(!exists);
  };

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
    <div className="group flex flex-col bg-white rounded-md border border-gray-200 overflow-hidden transition hover:border-gray-300">
      <div
        style={{ backgroundColor: "#F4F4F4" }}
        className="relative h-[250px] flex items-center justify-center p-5 overflow-hidden"
      >
        {discountLabel && (
          <span
            className={`absolute top-3 left-3 text-xs px-2.5 py-1 rounded z-10 ${
              discountLabel === "New" || discountLabel === "NEW"
                ? "bg-[#00FF66] text-black font-medium"
                : "bg-[#7A0026] text-white"
            }`}
          >
            {discountLabel}
          </span>
        )}

        <div className="absolute top-3 right-3 flex flex-col gap-2 z-10">
          <button
            type="button"
            aria-label={liked ? "Remove from wishlist" : "Add to wishlist"}
            onClick={handleToggleWishlist}
            className={`w-8 h-8 rounded-full bg-white flex items-center justify-center border border-gray-200 transition ${
              liked
                ? "text-[#7A0026] border-[#7A0026]"
                : "text-gray-800 hover:bg-[#7A0026] hover:text-white hover:border-[#7A0026]"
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
            className="w-8 h-8 rounded-full bg-white text-gray-800 border border-gray-200 flex items-center justify-center hover:bg-[#7A0026] hover:text-white hover:border-[#7A0026] transition"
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
            className="max-h-[185px] w-auto object-contain group-hover:scale-105 transition duration-300"
          />
        </Link>

        <button
          type="button"
          onClick={handleAddToCart}
          className={`absolute bottom-0 inset-x-0 text-white text-sm font-medium py-2.5 text-center transition duration-200 ${
            added
              ? "bg-[#7A0026] opacity-100 translate-y-0"
              : "bg-black hover:bg-[#7A0026] opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0"
          }`}
        >
          {added ? "Added To Cart" : "Add To Cart"}
        </button>
      </div>

      <div className="p-4 bg-white flex flex-col gap-1.5">
        <Link
          href={productHref}
          className="font-medium text-base text-gray-900 hover:text-[#7A0026] transition line-clamp-1"
        >
          {p.name}
        </Link>

        <div className="flex items-center gap-3 text-sm font-medium">
          <span className="text-[#7A0026]">${p.price}</span>
          {p.oldPrice && (
            <span className="line-through text-gray-400">${p.oldPrice}</span>
          )}
        </div>

        <div className="flex items-center gap-2 text-xs">
          <div className="flex items-center text-[#FFAD33]">
            {[1, 2, 3, 4, 5].map((star) => (
              <span key={star}>{star <= rating ? "★" : "☆"}</span>
            ))}
          </div>
          <span className="text-gray-400 font-medium">({reviews})</span>
        </div>

        {colors && (
          <div className="flex items-center gap-2 mt-1">
            {["#7A0026", "#9E1B32"].map((hex, idx) => (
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