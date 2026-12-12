"use client";

import React, { Suspense, useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import {
  categories,
  computerItems,
  electronicsSubCategories,
  fashionBrands,
  phoneBrands,
  products,
  womanFashionSubCategories,
} from "@/data/products";

const ITEMS_PER_PAGE = 18;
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

function getSmartPageNumbers(currentPage, totalPages) {
  if (totalPages <= 4) {
    return Array.from({ length: totalPages }, (_, i) => i + 1);
  }

  if (currentPage <= 2) {
    return [1, 2, 3, "...", totalPages];
  }

  if (currentPage >= totalPages - 1) {
    return [1, "...", totalPages - 2, totalPages - 1, totalPages];
  }

  return [
    1,
    "...",
    currentPage - 1,
    currentPage,
    currentPage + 1,
    "...",
    totalPages,
  ];
}

function ShopContent() {
  const router = useRouter();
  const searchParams = useSearchParams();

  const initialCategory = searchParams.get("cat") || "All";
  const initialSubCategory = searchParams.get("sub") || "All";
  const initialBrand = searchParams.get("brand") || "All";
  const initialSearch = searchParams.get("q") || "";

  const [selectedCategory, setSelectedCategory] = useState(initialCategory);
  const [selectedSubCategory, setSelectedSubCategory] =
    useState(initialSubCategory);
  const [selectedBrand, setSelectedBrand] = useState(initialBrand);
  const [searchQuery, setSearchQuery] = useState(initialSearch);
  const [maxPrice, setMaxPrice] = useState(3500);
  const [sortBy, setSortBy] = useState("default");
  const [perPage, setPerPage] = useState(ITEMS_PER_PAGE);
  const [currentPage, setCurrentPage] = useState(1);
  const [cartItems, setCartItems] = useState([]);
  const [wishlistItems, setWishlistItems] = useState([]);

  useEffect(() => {
    setCartItems(readCartFromStorage());

    try {
      const rawWish = window.localStorage.getItem(WISHLIST_STORAGE_KEY);
      const parsedWish = rawWish ? JSON.parse(rawWish) : [];
      setWishlistItems(Array.isArray(parsedWish) ? parsedWish : []);
    } catch {
      setWishlistItems([]);
    }
  }, []);

  useEffect(() => {
    const cat = searchParams.get("cat") || "All";
    const sub = searchParams.get("sub") || "All";
    const brand = searchParams.get("brand") || "All";
    const q = searchParams.get("q") || "";

    setSelectedCategory(cat);
    setSelectedSubCategory(sub);
    setSelectedBrand(brand);
    setSearchQuery(q);
    setCurrentPage(1);
  }, [searchParams]);

  useEffect(() => {
    setCurrentPage(1);
  }, [
    selectedCategory,
    selectedSubCategory,
    selectedBrand,
    searchQuery,
    maxPrice,
    sortBy,
    perPage,
  ]);

  const updateUrlFilters = (nextCat, nextSub, nextBrand, nextQ) => {
    const params = new URLSearchParams();
    if (nextCat && nextCat !== "All") params.set("cat", nextCat);
    if (nextSub && nextSub !== "All") params.set("sub", nextSub);
    if (nextBrand && nextBrand !== "All") params.set("brand", nextBrand);
    if (nextQ && nextQ.trim() !== "") params.set("q", nextQ.trim());

    const queryString = params.toString();
    router.push(queryString ? `/shop?${queryString}` : "/shop");
  };

  const handleSelectCategory = (cat) => {
    setSelectedCategory(cat);
    setSelectedSubCategory("All");
    setSelectedBrand("All");
    updateUrlFilters(cat, "All", "All", searchQuery);
  };

  const handleSelectSubCategory = (sub) => {
    setSelectedSubCategory(sub);
    setSelectedBrand("All");
    updateUrlFilters(selectedCategory, sub, "All", searchQuery);
  };

  const handleSelectBrand = (brand) => {
    setSelectedBrand(brand);
    updateUrlFilters(selectedCategory, selectedSubCategory, brand, searchQuery);
  };

  const handleResetFilters = () => {
    setSelectedCategory("All");
    setSelectedSubCategory("All");
    setSelectedBrand("All");
    setSearchQuery("");
    setMaxPrice(3500);
    setSortBy("default");
    setPerPage(ITEMS_PER_PAGE);
    setCurrentPage(1);
    router.push("/shop");
  };

  const handleAddToCart = (item) => {
    const idx = cartItems.findIndex((p) => String(p.id) === String(item.id));
    let next;
    if (idx > -1) {
      next = [...cartItems];
      next[idx] = {
        ...next[idx],
        quantity: (next[idx].quantity || 1) + 1,
      };
    } else {
      next = [...cartItems, { ...item, quantity: 1 }];
    }
    setCartItems(next);
    writeCartToStorage(next);
  };

  const handleToggleWishlist = (item) => {
    const exists = wishlistItems.some((w) => String(w.id) === String(item.id));
    const next = exists
      ? wishlistItems.filter((w) => String(w.id) !== String(item.id))
      : [...wishlistItems, item];
    setWishlistItems(next);
    try {
      window.localStorage.setItem(WISHLIST_STORAGE_KEY, JSON.stringify(next));
      queueMicrotask(() => {
        window.dispatchEvent(new Event("wishlist-updated"));
      });
    } catch {
      // ignore storage errors
    }
  };

  const filteredProducts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();

    const list = products.filter((item) => {
      if (
        selectedCategory &&
        selectedCategory !== "All" &&
        item.category !== selectedCategory
      ) {
        return false;
      }

      if (
        (selectedCategory === "Woman's Fashion" ||
          selectedCategory === "Electronics") &&
        selectedSubCategory &&
        selectedSubCategory !== "All" &&
        item.subCategory !== selectedSubCategory
      ) {
        return false;
      }

      if (selectedBrand && selectedBrand !== "All") {
        if (
          selectedCategory === "Electronics" &&
          selectedSubCategory === "Computer"
        ) {
          const matchesComponent =
            item.component === selectedBrand ||
            String(item.name || "")
              .toLowerCase()
              .includes(selectedBrand.toLowerCase());
          if (!matchesComponent) return false;
        } else if (item.brand !== selectedBrand) {
          return false;
        }
      }

      if (typeof item.price === "number" && item.price > maxPrice) {
        return false;
      }

      if (q) {
        const hay = `${item.name || ""} ${item.brand || ""} ${
          item.component || ""
        } ${item.category || ""} ${item.subCategory || ""}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }

      return true;
    });

    const sorted = [...list];
    if (sortBy === "price-low") {
      sorted.sort((a, b) => a.price - b.price);
    } else if (sortBy === "price-high") {
      sorted.sort((a, b) => b.price - a.price);
    } else if (sortBy === "rating") {
      sorted.sort((a, b) => (b.rating || 0) - (a.rating || 0));
    }

    return sorted;
  }, [
    selectedCategory,
    selectedSubCategory,
    selectedBrand,
    searchQuery,
    maxPrice,
    sortBy,
  ]);

  const totalItems = filteredProducts.length;
  const effectivePerPage = perPage === "all" ? Math.max(totalItems, 1) : perPage;
  const totalPages = Math.max(1, Math.ceil(totalItems / effectivePerPage));
  const safePage = Math.min(currentPage, totalPages);

  const paginatedProducts = useMemo(() => {
    if (perPage === "all") return filteredProducts;
    const start = (safePage - 1) * effectivePerPage;
    return filteredProducts.slice(start, start + effectivePerPage);
  }, [filteredProducts, perPage, safePage, effectivePerPage]);

  const paginationItems = useMemo(
    () => getSmartPageNumbers(safePage, totalPages),
    [safePage, totalPages]
  );

  const goToPage = (page) => {
    const next = Math.max(1, Math.min(page, totalPages));
    setCurrentPage(next);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const isInWishlist = (id) =>
    wishlistItems.some((item) => String(item.id) === String(id));

  const headingTitle =
    selectedCategory === "Electronics" &&
    (selectedSubCategory === "Phone" || selectedSubCategory === "Computer") &&
    selectedBrand !== "All"
      ? selectedBrand
      : (selectedCategory === "Woman's Fashion" ||
          selectedCategory === "Electronics") &&
        selectedSubCategory !== "All"
      ? selectedSubCategory
      : selectedCategory === "All"
      ? "All Products"
      : selectedCategory;

  const showPhoneBreadcrumbBrands =
    selectedCategory === "Electronics" && selectedSubCategory === "Phone";

  const showComputerBreadcrumbItems =
    selectedCategory === "Electronics" && selectedSubCategory === "Computer";

  const activePillOptions = showPhoneBreadcrumbBrands
    ? phoneBrands
    : showComputerBreadcrumbItems
    ? computerItems
    : null;

  return (
    <div
      className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8"
      style={{ backgroundColor: "#F3F3F4" }}
    >
      <div className="mb-6 grid grid-cols-1 lg:grid-cols-4 items-center gap-4">
        <div className="lg:col-span-1 text-sm text-gray-500 flex flex-wrap items-center gap-1.5">
          <Link href="/" className="hover:text-black">
            Home
          </Link>
          <span>/</span>
          <Link href="/shop" className="hover:text-black">
            Shop
          </Link>
          {selectedCategory !== "All" && (
            <>
              <span>/</span>
              <span className="text-gray-800">{selectedCategory}</span>
            </>
          )}
          {(selectedCategory === "Woman's Fashion" ||
            selectedCategory === "Electronics") &&
            selectedSubCategory !== "All" && (
              <>
                <span>/</span>
                <span className="text-[#7A0026] font-medium">
                  {selectedSubCategory}
                </span>
              </>
            )}
          {showComputerBreadcrumbItems && selectedBrand !== "All" && (
            <>
              <span>/</span>
              <span className="text-gray-800 font-medium">{selectedBrand}</span>
            </>
          )}
        </div>

        <div className="lg:col-span-3 flex items-center justify-center">
          {activePillOptions && (
            <div className="flex flex-wrap items-center justify-center gap-2 bg-[#F3F3F4] border border-gray-300/80 rounded-2xl px-3.5 py-2">
              {activePillOptions.map((option) => {
                const active = selectedBrand === option;
                return (
                  <button
                    key={option}
                    type="button"
                    onClick={() => handleSelectBrand(option)}
                    className={`px-3 py-1 rounded-full text-xs font-medium border transition ${
                      active
                        ? "bg-[#7A0026] text-white border-[#7A0026] shadow-xs"
                        : "bg-[#F3F3F4] text-gray-700 border-gray-300 hover:border-[#7A0026] hover:text-[#7A0026]"
                    }`}
                  >
                    {option}
                  </button>
                );
              })}
            </div>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        <aside className="lg:col-span-1 space-y-6">
          <div className="border border-gray-300/80 rounded-md p-4 bg-[#F3F3F4]">
            <h2 className="font-semibold text-base text-gray-900 mb-3">
              Categories
            </h2>
            <ul className="space-y-1.5">
              <li>
                <button
                  type="button"
                  onClick={() => handleSelectCategory("All")}
                  className={`w-full flex items-center justify-between px-3 py-2 rounded text-sm text-left transition ${
                    selectedCategory === "All"
                      ? "bg-[#7A0026] text-white font-medium"
                      : "text-gray-700 hover:bg-black/5"
                  }`}
                >
                  <span>All Products</span>
                  <span>→</span>
                </button>
              </li>
              {categories.map((cat) => {
                const active = selectedCategory === cat;
                return (
                  <li key={cat}>
                    <button
                      type="button"
                      onClick={() => handleSelectCategory(cat)}
                      className={`w-full flex items-center justify-between px-3 py-2 rounded text-sm text-left transition ${
                        active
                          ? "bg-[#7A0026] text-white font-medium"
                          : "text-gray-700 hover:bg-black/5"
                      }`}
                    >
                      <span>{cat}</span>
                      <span>→</span>
                    </button>
                  </li>
                );
              })}
            </ul>
          </div>

          {selectedCategory === "Electronics" && (
            <div className="border border-gray-300/80 rounded-md p-4 bg-[#F3F3F4]">
              <h2 className="font-semibold text-base text-gray-900 mb-3">
                Electronics Items
              </h2>
              <ul className="space-y-1.5">
                {electronicsSubCategories.map((sub) => {
                  const active = selectedSubCategory === sub;
                  return (
                    <li key={sub}>
                      <button
                        type="button"
                        onClick={() => handleSelectSubCategory(sub)}
                        className={`w-full flex items-center justify-between px-3 py-2 rounded text-sm text-left transition ${
                          active
                            ? "bg-[#7A0026] text-white font-medium"
                            : "text-gray-700 hover:bg-black/5"
                        }`}
                      >
                        <span>{sub}</span>
                        <span>→</span>
                      </button>
                    </li>
                  );
                })}
              </ul>
            </div>
          )}

          {selectedCategory === "Woman's Fashion" && (
            <div className="border border-gray-300/80 rounded-md p-4 bg-[#F3F3F4]">
              <h2 className="font-semibold text-base text-gray-900 mb-3">
                Woman&apos;s Fashion Items
              </h2>
              <ul className="space-y-1.5">
                {womanFashionSubCategories.map((sub) => {
                  const active = selectedSubCategory === sub;
                  return (
                    <li key={sub}>
                      <button
                        type="button"
                        onClick={() => handleSelectSubCategory(sub)}
                        className={`w-full flex items-center justify-between px-3 py-2 rounded text-sm text-left transition ${
                          active
                            ? "bg-[#7A0026] text-white font-medium"
                            : "text-gray-700 hover:bg-black/5"
                        }`}
                      >
                        <span>{sub}</span>
                        <span>→</span>
                      </button>
                    </li>
                  );
                })}
              </ul>
            </div>
          )}

          {selectedCategory === "Woman's Fashion" && (
            <div className="border border-gray-300/80 rounded-md p-4 bg-[#F3F3F4]">
              <h2 className="font-semibold text-base text-gray-900 mb-3">
                Woman&apos;s Fashion Brands
              </h2>
              <ul className="space-y-1.5 max-h-64 overflow-y-auto pr-1">
                {fashionBrands.map((brand) => {
                  const active = selectedBrand === brand;
                  return (
                    <li key={brand}>
                      <button
                        type="button"
                        onClick={() => handleSelectBrand(brand)}
                        className={`w-full flex items-center justify-between px-3 py-2 rounded text-sm text-left transition ${
                          active
                            ? "bg-[#7A0026] text-white font-medium"
                            : "text-gray-700 hover:bg-black/5"
                        }`}
                      >
                        <span>{brand}</span>
                      </button>
                    </li>
                  );
                })}
              </ul>
            </div>
          )}

          <div className="border border-gray-300/80 rounded-md p-4 bg-[#F3F3F4]">
            <div className="flex items-center justify-between mb-2">
              <h2 className="font-semibold text-base text-gray-900">
                Price Range
              </h2>
              <span className="text-xs font-medium text-[#7A0026]">
                Up to ${maxPrice}
              </span>
            </div>
            <input
              type="range"
              min={20}
              max={3500}
              step={10}
              value={maxPrice}
              onChange={(e) => setMaxPrice(Number(e.target.value))}
              className="w-full accent-[#7A0026] cursor-pointer"
            />
          </div>
        </aside>

        <main className="lg:col-span-3">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 pb-5 mb-6 border-b border-gray-300/80">
            <div className="flex items-baseline gap-3">
              <h1 className="text-2xl font-bold text-gray-900">
                {headingTitle}
              </h1>
              <span className="text-sm text-gray-600 bg-black/5 px-2.5 py-0.5 rounded-full">
                {totalItems} items
              </span>
            </div>

            <div className="flex flex-wrap items-center gap-3 text-sm">
              <label className="flex items-center gap-2 text-gray-700">
                <span>Show:</span>
                <select
                  value={perPage}
                  onChange={(e) => {
                    const val = e.target.value;
                    setPerPage(val === "all" ? "all" : Number(val));
                  }}
                  className="border border-gray-300 rounded px-2.5 py-1.5 bg-[#F3F3F4] text-gray-900"
                >
                  <option value={18}>18</option>
                  <option value={36}>36</option>
                  <option value="all">All</option>
                </select>
              </label>

              <label className="flex items-center gap-2 text-gray-700">
                <span>Sort By:</span>
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="border border-gray-300 rounded px-2.5 py-1.5 bg-[#F3F3F4] text-gray-900"
                >
                  <option value="default">Default</option>
                  <option value="price-low">Price: Low to High</option>
                  <option value="price-high">Price: High to Low</option>
                  <option value="rating">Top Rated</option>
                </select>
              </label>
            </div>
          </div>

          {totalItems === 0 ? (
            <div className="border border-gray-300/80 rounded-lg p-12 text-center bg-[#F3F3F4]">
              <p className="text-gray-600 mb-4">
                No products found matching your current filter selection.
              </p>
              <button
                type="button"
                onClick={handleResetFilters}
                className="px-5 py-2.5 rounded bg-[#7A0026] text-white text-sm font-medium hover:bg-[#5E001D] transition"
              >
                Reset Filters
              </button>
            </div>
          ) : (
            <>
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
                {paginatedProducts.map((item) => {
                  const discount =
                    item.old && item.old > item.price
                      ? Math.round(((item.old - item.price) / item.old) * 100)
                      : null;
                  const wishlisted = isInWishlist(item.id);

                  return (
                    <div
                      key={item.id}
                      style={{ backgroundColor: "#F7F7F7" }}
                      className="group border border-gray-300/80 rounded-md overflow-hidden flex flex-col justify-between hover:shadow-md transition"
                    >
                      <div>
                        <div
                          style={{ backgroundColor: "#F7F7F7" }}
                          className="relative h-56 flex items-center justify-center p-0 overflow-hidden"
                        >
                          {discount && (
                            <span className="absolute top-3 left-3 bg-[#7A0026] text-white text-xs font-medium px-2.5 py-1 rounded z-10">
                              -{discount}%
                            </span>
                          )}

                          <div className="absolute top-3 right-3 flex flex-col gap-2 z-10">
                            <button
                              type="button"
                              onClick={() => handleToggleWishlist(item)}
                              aria-label="Toggle wishlist"
                              style={{ backgroundColor: "#F7F7F7" }}
                              className={`w-8 h-8 rounded-full flex items-center justify-center border transition ${
                                wishlisted
                                  ? "!bg-[#7A0026] text-white border-[#7A0026]"
                                  : "text-gray-800 border-gray-300 hover:bg-black/5"
                              }`}
                            >
                              ♥
                            </button>
                            <Link
                              href={`/product/${item.id}`}
                              aria-label="View product"
                              style={{ backgroundColor: "#F7F7F7" }}
                              className="w-8 h-8 rounded-full text-gray-800 border border-gray-300 flex items-center justify-center hover:bg-black/5 transition text-xs font-semibold"
                            >
                              ◎
                            </Link>
                          </div>

                          <Link
                            href={`/product/${item.id}`}
                            style={{ backgroundColor: "#F7F7F7" }}
                            className="w-full h-full flex items-center justify-center"
                          >
                            <img
                              src={item.img}
                              alt={item.name}
                              className="max-h-full max-w-full object-contain group-hover:scale-105 transition duration-300"
                            />
                          </Link>
                        </div>

                        <button
                          type="button"
                          onClick={() => handleAddToCart(item)}
                          className="w-full py-2.5 bg-black text-white text-sm font-medium hover:bg-[#7A0026] transition"
                        >
                          Add To Cart
                        </button>
                      </div>

                      <div
                        style={{ backgroundColor: "#F7F7F7" }}
                        className="p-4 space-y-1.5"
                      >
                        <Link
                          href={`/product/${item.id}`}
                          className="block font-medium text-gray-900 hover:text-[#7A0026] line-clamp-1"
                        >
                          {item.name}
                        </Link>

                        <div className="flex items-center gap-2 text-sm">
                          <span className="font-semibold text-[#7A0026]">
                            ${item.price}
                          </span>
                          {item.old && (
                            <span className="text-gray-500 line-through">
                              ${item.old}
                            </span>
                          )}
                        </div>

                        <div className="flex items-center gap-1.5 text-xs text-gray-600">
                          <span className="text-amber-400">
                            {"★".repeat(item.rating || 4)}
                            {"☆".repeat(Math.max(0, 5 - (item.rating || 4)))}
                          </span>
                          <span>({item.reviews || 0})</span>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>

              {perPage !== "all" && totalPages > 1 && (
                <div className="mt-10 flex items-center justify-center gap-2">
                  <button
                    type="button"
                    onClick={() => goToPage(safePage - 1)}
                    disabled={safePage === 1}
                    className="px-4 h-10 rounded border border-gray-300 bg-[#F3F3F4] text-sm font-medium text-gray-800 hover:bg-black/5 disabled:opacity-40 disabled:cursor-not-allowed transition"
                  >
                    Prev
                  </button>

                  {paginationItems.map((entry, idx) => {
                    if (entry === "...") {
                      return (
                        <span
                          key={`dots-${idx}`}
                          className="min-w-[32px] h-10 flex items-center justify-center text-sm text-gray-500 select-none"
                        >
                          ...
                        </span>
                      );
                    }

                    const pageNumber = entry;
                    const active = pageNumber === safePage;

                    return (
                      <button
                        key={pageNumber}
                        type="button"
                        onClick={() => goToPage(pageNumber)}
                        className={`min-w-[40px] h-10 px-3 rounded border text-sm font-medium transition ${
                          active
                            ? "bg-[#7A0026] text-white border-[#7A0026]"
                            : "bg-[#F3F3F4] text-gray-800 border-gray-300 hover:bg-black/5"
                        }`}
                      >
                        {pageNumber}
                      </button>
                    );
                  })}

                  <button
                    type="button"
                    onClick={() => goToPage(safePage + 1)}
                    disabled={safePage === totalPages}
                    className="px-4 h-10 rounded border border-gray-300 bg-[#F3F3F4] text-sm font-medium text-gray-800 hover:bg-black/5 disabled:opacity-40 disabled:cursor-not-allowed transition"
                  >
                    Next
                  </button>
                </div>
              )}
            </>
          )}
        </main>
      </div>
    </div>
  );
}

export default function ShopPage() {
  return (
    <Suspense
      fallback={
        <div className="max-w-7xl mx-auto px-4 py-12 text-center text-gray-600">
          Loading products...
        </div>
      }
    >
      <ShopContent />
    </Suspense>
  );
}