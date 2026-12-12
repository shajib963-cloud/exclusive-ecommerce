"use client";

import React, { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { products } from "@/data/products";

const CART_STORAGE_KEY = "exclusive_cart_items";
const LEGACY_CART_KEY = "cart";
const WISHLIST_STORAGE_KEY = "exclusive_wishlist_items";

function readCartFromStorage() {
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

function getStorageMultiplier(storageLabel) {
  switch (storageLabel) {
    case "128GB":
      return 0.9;
    case "256GB":
      return 1;
    case "512GB":
      return 1.15;
    case "1TB":
      return 1.35;
    case "2TB":
      return 1.6;
    default:
      return 1;
  }
}

export default function ProductDetailsPage() {
  const params = useParams();
  const productId = params?.id;

  const product = useMemo(() => {
    return products.find((item) => String(item.id) === String(productId));
  }, [productId]);

  const isPhone = product?.subCategory === "Phone";

  const colorVariants = useMemo(() => {
    if (!product) return [];
    if (Array.isArray(product.colors) && product.colors.length > 0) {
      return product.colors.map((c, idx) =>
        typeof c === "string"
          ? { name: c, img: product.gallery?.[idx] || product.img }
          : { name: c.name, img: c.img || product.gallery?.[idx] || product.img }
      );
    }
    return [{ name: "Default", img: product.img }];
  }, [product]);

  const storageOptions = useMemo(() => {
    if (!product) return [];
    if (
      Array.isArray(product.storageOptions) &&
      product.storageOptions.length > 0
    ) {
      return product.storageOptions;
    }
    return ["128GB", "256GB", "512GB", "1TB"];
  }, [product]);

  const galleryImages = useMemo(() => {
    if (!product) return [];
    const list = [];
    if (product.img) list.push(product.img);
    if (Array.isArray(product.gallery)) {
      product.gallery.forEach((g) => {
        if (g && !list.includes(g)) list.push(g);
      });
    }
    colorVariants.forEach((c) => {
      if (c.img && !list.includes(c.img)) list.push(c.img);
    });
    return list.length > 0 ? list : ["/products/p1.png"];
  }, [product, colorVariants]);

  const [activeImage, setActiveImage] = useState("/products/p1.png");
  const [selectedColor, setSelectedColor] = useState("Default");
  const [selectedStorage, setSelectedStorage] = useState("256GB");
  const [quantity, setQuantity] = useState(1);
  const [wishlisted, setWishlisted] = useState(false);
  const [addedNotice, setAddedNotice] = useState(false);

  useEffect(() => {
    if (!product) return;
    const defaultImg = galleryImages[0] || product.img || "/products/p1.png";
    setActiveImage(defaultImg);
    setSelectedColor(colorVariants[0]?.name || "Default");
    setSelectedStorage(
      storageOptions.includes("256GB") ? "256GB" : storageOptions[0] || "256GB"
    );
    setQuantity(1);
    setAddedNotice(false);

    try {
      const rawWish = window.localStorage.getItem(WISHLIST_STORAGE_KEY);
      const parsedWish = rawWish ? JSON.parse(rawWish) : [];
      const exists =
        Array.isArray(parsedWish) &&
        parsedWish.some((w) => String(w.id) === String(product.id));
      setWishlisted(Boolean(exists));
    } catch {
      setWishlisted(false);
    }
  }, [product, galleryImages, colorVariants, storageOptions]);

  const currentPrice = useMemo(() => {
    if (!product) return 0;
    if (!isPhone) return product.price;

    if (
      product.storagePrices &&
      typeof product.storagePrices === "object" &&
      typeof product.storagePrices[selectedStorage] === "number"
    ) {
      return product.storagePrices[selectedStorage];
    }

    const baseStorage = storageOptions.includes("256GB")
      ? "256GB"
      : storageOptions[0] || "256GB";
    const baseMultiplier = getStorageMultiplier(baseStorage);
    const targetMultiplier = getStorageMultiplier(selectedStorage);
    const normalizedBasePrice =
      baseMultiplier > 0 ? product.price / baseMultiplier : product.price;

    return Math.round(normalizedBasePrice * targetMultiplier);
  }, [product, isPhone, selectedStorage, storageOptions]);

  const currentOldPrice = useMemo(() => {
    if (!product || !product.old) return null;
    if (!isPhone || !product.price || product.price <= 0) return product.old;

    const ratio = product.old / product.price;
    const computedOld = Math.round(currentPrice * ratio);
    return computedOld > currentPrice ? computedOld : currentPrice + 80;
  }, [product, isPhone, currentPrice]);

  if (!product) {
    return (
      <div
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 text-center"
        style={{ backgroundColor: "#F3F3F4" }}
      >
        <h1 className="text-2xl font-bold text-gray-900 mb-3">
          Product Not Found
        </h1>
        <p className="text-gray-600 mb-6">
          The product you are looking for does not exist or may have been removed.
        </p>
        <Link
          href="/shop"
          className="inline-block px-6 py-2.5 rounded bg-[#7A0026] text-white text-sm font-medium hover:bg-[#5E001D] transition"
        >
          Back to Shop
        </Link>
      </div>
    );
  }

  const handleSelectColorVariant = (variant) => {
    setSelectedColor(variant.name);
    if (variant.img) {
      setActiveImage(variant.img);
    }
  };

  const handleAddToCart = () => {
    const currentCart = readCartFromStorage();
    const variantKey = isPhone
      ? `${product.id}-${selectedColor}-${selectedStorage}`
      : `${product.id}`;

    const idx = currentCart.findIndex(
      (item) =>
        String(item.cartKey || item.id) === String(variantKey) ||
        (!isPhone && String(item.id) === String(product.id))
    );

    const nextItem = {
      ...product,
      price: currentPrice,
      old: currentOldPrice,
      cartKey: variantKey,
      img: activeImage || product.img,
      selectedColor: isPhone ? selectedColor : undefined,
      selectedStorage: isPhone ? selectedStorage : undefined,
      quantity,
    };

    let nextCart;
    if (idx > -1) {
      nextCart = [...currentCart];
      nextCart[idx] = {
        ...nextCart[idx],
        price: currentPrice,
        old: currentOldPrice,
        quantity: (nextCart[idx].quantity || 1) + quantity,
        img: activeImage || nextCart[idx].img,
      };
    } else {
      nextCart = [...currentCart, nextItem];
    }

    writeCartToStorage(nextCart);
    setAddedNotice(true);
    setTimeout(() => setAddedNotice(false), 2000);
  };

  const handleToggleWishlist = () => {
    try {
      const rawWish = window.localStorage.getItem(WISHLIST_STORAGE_KEY);
      const parsedWish = rawWish ? JSON.parse(rawWish) : [];
      const list = Array.isArray(parsedWish) ? parsedWish : [];
      const exists = list.some((w) => String(w.id) === String(product.id));
      const next = exists
        ? list.filter((w) => String(w.id) !== String(product.id))
        : [...list, product];

      window.localStorage.setItem(WISHLIST_STORAGE_KEY, JSON.stringify(next));
      setWishlisted(!exists);
      queueMicrotask(() => {
        window.dispatchEvent(new Event("wishlist-updated"));
      });
    } catch {
      // ignore storage errors
    }
  };

  const discount =
    currentOldPrice && currentOldPrice > currentPrice
      ? Math.round(((currentOldPrice - currentPrice) / currentOldPrice) * 100)
      : null;

  const productBio =
    product.description ||
    `${product.name} from ${product.brand || "our collection"} in ${
      product.category
    }. Crafted for everyday reliability, clean design, and lasting performance.`;

  const phoneSummaryText = isPhone
    ? `${product.name.replace(/\s+\d+(GB|TB)$/i, "")} ${selectedColor} ${selectedStorage}`
    : "";

  return (
    <div
      className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8"
      style={{ backgroundColor: "#F3F3F4" }}
    >
      <div className="mb-6 text-sm text-gray-500 flex flex-wrap items-center gap-1.5">
        <Link href="/" className="hover:text-black">
          Home
        </Link>
        <span>/</span>
        <Link href="/shop" className="hover:text-black">
          Shop
        </Link>
        {product.category && (
          <>
            <span>/</span>
            <Link
              href={`/shop?cat=${encodeURIComponent(product.category)}`}
              className="hover:text-black"
            >
              {product.category}
            </Link>
          </>
        )}
        {product.subCategory && (
          <>
            <span>/</span>
            <Link
              href={`/shop?cat=${encodeURIComponent(
                product.category
              )}&sub=${encodeURIComponent(product.subCategory)}`}
              className="hover:text-black"
            >
              {product.subCategory}
            </Link>
          </>
        )}
        <span>/</span>
        <span className="text-[#7A0026] font-medium line-clamp-1">
          {product.name}
        </span>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-6 space-y-4">
          <div
            style={{ backgroundColor: "#F7F7F7" }}
            className="relative h-96 sm:h-[440px] border border-gray-300/80 rounded-lg flex items-center justify-center overflow-hidden p-4"
          >
            {discount && (
              <span className="absolute top-3 left-3 bg-[#7A0026] text-white text-xs font-medium px-2.5 py-1 rounded z-10">
                -{discount}%
              </span>
            )}
            <img
              src={activeImage}
              alt={product.name}
              className="max-h-full max-w-full object-contain transition duration-300"
            />
          </div>

          {galleryImages.length > 1 && (
            <div className="flex flex-wrap items-center gap-3">
              {galleryImages.map((imgSrc, idx) => {
                const isActive = activeImage === imgSrc;
                return (
                  <button
                    key={`${imgSrc}-${idx}`}
                    type="button"
                    onClick={() => setActiveImage(imgSrc)}
                    style={{ backgroundColor: "#F7F7F7" }}
                    className={`w-20 h-20 rounded-md border-2 p-1.5 flex items-center justify-center overflow-hidden transition ${
                      isActive
                        ? "border-[#7A0026]"
                        : "border-gray-300/80 hover:border-gray-500"
                    }`}
                  >
                    <img
                      src={imgSrc}
                      alt={`${product.name} view ${idx + 1}`}
                      className="max-h-full max-w-full object-contain"
                    />
                  </button>
                );
              })}
            </div>
          )}
        </div>

        <div className="lg:col-span-6 space-y-5">
          <div className="space-y-2">
            <div className="flex items-center gap-2 text-xs font-medium text-gray-600">
              {product.brand && (
                <span className="px-2.5 py-0.5 rounded-full bg-black/5 text-gray-800">
                  {product.brand}
                </span>
              )}
              <span className="text-emerald-700 font-semibold">In Stock</span>
            </div>

            <h1 className="text-2xl sm:text-3xl font-bold text-gray-900">
              {product.name}
            </h1>

            <div className="flex items-center gap-3 text-sm">
              <span className="text-amber-400">
                {"★".repeat(product.rating || 4)}
                {"☆".repeat(Math.max(0, 5 - (product.rating || 4)))}
              </span>
              <span className="text-gray-600">
                ({product.reviews || 0} Reviews)
              </span>
            </div>

            <div className="flex items-center gap-3 pt-1">
              <span className="text-2xl font-bold text-[#7A0026]">
                ${currentPrice}
              </span>
              {currentOldPrice && (
                <span className="text-lg text-gray-500 line-through">
                  ${currentOldPrice}
                </span>
              )}
            </div>
          </div>

          <p className="text-sm sm:text-base text-gray-700 leading-relaxed border-b border-gray-300/80 pb-5">
            {productBio}
          </p>

          {isPhone && (
            <div className="space-y-5 border-b border-gray-300/80 pb-5">
              <div>
                <div className="text-sm font-medium text-gray-800 mb-2.5">
                  Color :{" "}
                  <span className="font-semibold text-gray-900">
                    {selectedColor}
                  </span>
                </div>
                <div className="flex flex-wrap items-center gap-3">
                  {colorVariants.map((variant) => {
                    const isSelected = selectedColor === variant.name;
                    return (
                      <button
                        key={variant.name}
                        type="button"
                        onClick={() => handleSelectColorVariant(variant)}
                        title={variant.name}
                        aria-label={variant.name}
                        style={{ backgroundColor: "#F7F7F7" }}
                        className={`w-14 h-14 rounded-lg border-2 p-1 flex items-center justify-center overflow-hidden transition ${
                          isSelected
                            ? "border-[#7A0026] ring-2 ring-[#7A0026]/20"
                            : "border-gray-300 hover:border-gray-500"
                        }`}
                      >
                        <img
                          src={variant.img || product.img}
                          alt={variant.name}
                          className="max-h-full max-w-full object-contain"
                        />
                      </button>
                    );
                  })}
                </div>
              </div>

              <div>
                <div className="text-sm font-medium text-gray-800 mb-2.5">
                  RAM &amp; Storage:
                </div>
                <div className="flex flex-wrap items-center gap-2.5">
                  {storageOptions.map((storage) => {
                    const active = selectedStorage === storage;
                    return (
                      <button
                        key={storage}
                        type="button"
                        onClick={() => setSelectedStorage(storage)}
                        style={{ backgroundColor: "#F7F7F7" }}
                        className={`px-4 py-2 rounded-lg text-xs sm:text-sm font-medium border transition ${
                          active
                            ? "border-[#7A0026] text-[#7A0026] ring-1 ring-[#7A0026]"
                            : "border-gray-300 text-gray-800 hover:border-gray-500"
                        }`}
                      >
                        {storage}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="text-sm font-medium text-gray-800 pt-1">
                {phoneSummaryText}
              </div>
            </div>
          )}

          <div className="flex flex-wrap items-center gap-3 pt-1">
            <div className="flex items-center border border-gray-300 rounded-md bg-[#F7F7F7]">
              <button
                type="button"
                onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                className="w-10 h-11 flex items-center justify-center text-gray-800 hover:bg-black/5 font-semibold"
              >
                -
              </button>
              <span className="w-10 text-center text-sm font-semibold text-gray-900">
                {quantity}
              </span>
              <button
                type="button"
                onClick={() => setQuantity((q) => q + 1)}
                className="w-10 h-11 flex items-center justify-center text-gray-800 hover:bg-black/5 font-semibold"
              >
                +
              </button>
            </div>

            <button
              type="button"
              onClick={handleAddToCart}
              className="flex-1 min-w-[160px] h-11 px-6 rounded-md bg-[#7A0026] text-white text-sm font-medium hover:bg-[#5E001D] transition"
            >
              {addedNotice ? "Added to Cart" : "Add To Cart"}
            </button>

            <button
              type="button"
              onClick={handleToggleWishlist}
              aria-label="Toggle wishlist"
              className={`w-11 h-11 rounded-md border flex items-center justify-center transition ${
                wishlisted
                  ? "bg-[#7A0026] text-white border-[#7A0026]"
                  : "bg-[#F7F7F7] text-gray-800 border-gray-300 hover:bg-black/5"
              }`}
            >
              ♥
            </button>
          </div>

          {product.specs && typeof product.specs === "object" && (
            <div className="border border-gray-300/80 rounded-lg p-4 bg-[#F7F7F7] space-y-2 text-sm">
              <h2 className="font-semibold text-gray-900 mb-1">
                Key Specifications
              </h2>
              {Object.entries(product.specs).map(([key, value]) => (
                <div
                  key={key}
                  className="flex flex-col sm:flex-row sm:justify-between gap-1 border-b border-gray-200/80 last:border-none pb-1.5 last:pb-0"
                >
                  <span className="capitalize font-medium text-gray-600">
                    {key}
                  </span>
                  <span className="text-gray-900 sm:text-right">{value}</span>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}