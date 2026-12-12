"use client";
import Link from "next/link";
import { useEffect, useMemo, useRef, useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import { products as allProducts, categories as allCategories } from "@/data/products";

const TYPING_PHRASES = [
  "What are you looking for?",
  "Search western dresses...",
  "Search mechanical keyboards...",
  "Search wireless speakers...",
];

const CART_STORAGE_KEY = "exclusive_cart_items";
const LEGACY_CART_KEY = "cart";

const WISHLIST_STORAGE_KEY = "exclusive_wishlist_items";
const SECONDARY_WISHLIST_KEY = "exclusive_wishlist";
const LEGACY_WISHLIST_KEY = "wishlist";

function getCartTotalCountFromStorage() {
  if (typeof window === "undefined") return 0;
  try {
    const raw =
      window.localStorage.getItem(CART_STORAGE_KEY) ||
      window.localStorage.getItem(LEGACY_CART_KEY);
    if (!raw) return 0;

    const parsed = JSON.parse(raw);
    const items = Array.isArray(parsed)
      ? parsed
      : parsed && Array.isArray(parsed.items)
      ? parsed.items
      : [];

    return items.reduce((sum, item) => {
      const qty = Number(item?.quantity);
      return sum + (Number.isFinite(qty) && qty > 0 ? qty : 1);
    }, 0);
  } catch {
    return 0;
  }
}

function getWishlistCountFromStorage() {
  if (typeof window === "undefined") return 0;
  try {
    const raw =
      window.localStorage.getItem(WISHLIST_STORAGE_KEY) ||
      window.localStorage.getItem(SECONDARY_WISHLIST_KEY) ||
      window.localStorage.getItem(LEGACY_WISHLIST_KEY);
    if (!raw) return 0;

    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed)) return parsed.length;
    if (parsed && Array.isArray(parsed.items)) return parsed.items.length;
    return 0;
  } catch {
    return 0;
  }
}

export default function Navbar() {
  const pathname = usePathname();
  const router = useRouter();
  const searchContainerRef = useRef(null);
  const userMenuRef = useRef(null);

  const [query, setQuery] = useState("");
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isUserMenuOpen, setIsUserMenuOpen] = useState(false);
  const [activeTab, setActiveTab] = useState("products");
  const [phraseIndex, setPhraseIndex] = useState(0);
  const [charIndex, setCharIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);
  const [cartCount, setCartCount] = useState(0);
  const [wishlistCount, setWishlistCount] = useState(0);

  useEffect(() => {
    const syncStoreCounts = () => {
      setCartCount(getCartTotalCountFromStorage());
      setWishlistCount(getWishlistCountFromStorage());
    };

    syncStoreCounts();
    window.addEventListener("cartUpdated", syncStoreCounts);
    window.addEventListener("cart-updated", syncStoreCounts);
    window.addEventListener("wishlistUpdated", syncStoreCounts);
    window.addEventListener("wishlist-updated", syncStoreCounts);
    window.addEventListener("storage", syncStoreCounts);
    window.addEventListener("focus", syncStoreCounts);
    return () => {
      window.removeEventListener("cartUpdated", syncStoreCounts);
      window.removeEventListener("cart-updated", syncStoreCounts);
      window.removeEventListener("wishlistUpdated", syncStoreCounts);
      window.removeEventListener("wishlist-updated", syncStoreCounts);
      window.removeEventListener("storage", syncStoreCounts);
      window.removeEventListener("focus", syncStoreCounts);
    };
  }, [pathname]);

  useEffect(() => {
    setIsSearchOpen(false);
    setIsUserMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    const handleOutsideClick = (event) => {
      if (
        searchContainerRef.current &&
        !searchContainerRef.current.contains(event.target)
      ) {
        setIsSearchOpen(false);
      }

      if (
        userMenuRef.current &&
        !userMenuRef.current.contains(event.target)
      ) {
        setIsUserMenuOpen(false);
      }
    };

    const handleEscape = (event) => {
      if (event.key === "Escape") {
        setIsSearchOpen(false);
        setIsUserMenuOpen(false);
      }
    };

    document.addEventListener("mousedown", handleOutsideClick);
    document.addEventListener("keydown", handleEscape);
    return () => {
      document.removeEventListener("mousedown", handleOutsideClick);
      document.removeEventListener("keydown", handleEscape);
    };
  }, []);

  useEffect(() => {
    const currentPhrase = TYPING_PHRASES[phraseIndex];

    let delay = isDeleting ? 45 : 85;
    if (!isDeleting && charIndex === currentPhrase.length) {
      delay = 1400;
    } else if (isDeleting && charIndex === 0) {
      delay = 300;
    }

    const timer = setTimeout(() => {
      if (!isDeleting && charIndex < currentPhrase.length) {
        setCharIndex((prev) => prev + 1);
      } else if (!isDeleting && charIndex === currentPhrase.length) {
        setIsDeleting(true);
      } else if (isDeleting && charIndex > 0) {
        setCharIndex((prev) => prev - 1);
      } else {
        setIsDeleting(false);
        setPhraseIndex((prev) => (prev + 1) % TYPING_PHRASES.length);
      }
    }, delay);

    return () => clearTimeout(timer);
  }, [charIndex, isDeleting, phraseIndex]);

  const normalizedQuery = query.trim().toLowerCase();

  const matchedProducts = useMemo(() => {
    const list = Array.isArray(allProducts) ? allProducts : [];
    if (!normalizedQuery) return list.slice(0, 8);

    const terms = normalizedQuery.split(/\s+/).filter(Boolean);
    return list.filter((item) => {
      const searchableText = [
        item?.name,
        item?.brand,
        item?.category,
        item?.subCategory,
        item?.component,
      ]
        .filter(Boolean)
        .join(" ")
        .toLowerCase();

      return terms.every((term) => searchableText.includes(term));
    });
  }, [normalizedQuery]);

  const matchedCategories = useMemo(() => {
    const baseList = Array.isArray(allCategories) ? allCategories : [];
    const extraSubs = [];

    (Array.isArray(allProducts) ? allProducts : []).forEach((item) => {
      if (item?.subCategory) extraSubs.push(item.subCategory);
      if (item?.component) extraSubs.push(item.component);
    });

    const uniqueCategories = Array.from(new Set([...baseList, ...extraSubs]));

    if (!normalizedQuery) return uniqueCategories;

    const terms = normalizedQuery.split(/\s+/).filter(Boolean);
    return uniqueCategories.filter((cat) => {
      const lower = String(cat).toLowerCase();
      return terms.every((term) => lower.includes(term));
    });
  }, [normalizedQuery]);

  const animatedPlaceholder =
    TYPING_PHRASES[phraseIndex].slice(0, charIndex) + "|";

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    const trimmed = query.trim();
    setIsSearchOpen(false);
    if (trimmed) {
      router.push(`/shop?q=${encodeURIComponent(trimmed)}`);
    } else {
      router.push("/shop");
    }
  };

  const handleProductSelect = (productId) => {
    setIsSearchOpen(false);
    router.push(`/product/${productId}`);
  };

  const handleCategorySelect = (categoryName) => {
    setIsSearchOpen(false);
    router.push(`/shop?category=${encodeURIComponent(categoryName)}`);
  };

  const handleSeeAllResults = () => {
    const trimmed = query.trim();
    setIsSearchOpen(false);
    if (trimmed) {
      router.push(`/shop?q=${encodeURIComponent(trimmed)}`);
    } else {
      router.push("/shop");
    }
  };

  const handleLogout = () => {
    try {
      window.localStorage.removeItem("exclusive_user");
      window.localStorage.removeItem("user");
      window.localStorage.removeItem("token");
      window.dispatchEvent(new Event("authUpdated"));
    } catch {
      // ignore storage errors
    }
    setIsUserMenuOpen(false);
    router.push("/login");
  };

  const navLinks = [
    { label: "Home", href: "/" },
    { label: "Contact", href: "/contact" },
    { label: "About", href: "/about" },
    { label: "Sign Up", href: "/signup" },
  ];

  const userMenuItems = [
    {
      label: "Manage My Account",
      href: "/account",
      icon: (
        <svg
          viewBox="0 0 24 24"
          className="w-5 h-5 shrink-0"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.75"
        >
          <circle cx="12" cy="8" r="3.5" />
          <path d="M5 19.5c0-3.2 3.1-5.5 7-5.5s7 2.3 7 5.5" strokeLinecap="round" />
        </svg>
      ),
    },
    {
      label: "My Order",
      href: "/account?tab=orders",
      icon: (
        <svg
          viewBox="0 0 24 24"
          className="w-5 h-5 shrink-0"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.75"
        >
          <path d="M6 7h12l1 12H5L6 7Z" strokeLinejoin="round" />
          <path d="M9 7V5.5a3 3 0 0 1 6 0V7" strokeLinecap="round" />
        </svg>
      ),
    },
    {
      label: "My Cancellations",
      href: "/account?tab=cancellations",
      icon: (
        <svg
          viewBox="0 0 24 24"
          className="w-5 h-5 shrink-0"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.75"
        >
          <circle cx="12" cy="12" r="8.5" />
          <path d="m9.5 9.5 5 5M14.5 9.5l-5 5" strokeLinecap="round" />
        </svg>
      ),
    },
    {
      label: "My Reviews",
      href: "/account?tab=reviews",
      icon: (
        <svg
          viewBox="0 0 24 24"
          className="w-5 h-5 shrink-0"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.75"
        >
          <path
            d="m12 4.5 2.35 4.76 5.25.76-3.8 3.7.9 5.23L12 16.7l-4.7 2.47.9-5.23-3.8-3.7 5.25-.76L12 4.5Z"
            strokeLinejoin="round"
          />
        </svg>
      ),
    },
  ];

  return (
    <header className="w-full bg-white border-b border-black/15 sticky top-0 z-40">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between gap-4">
        <Link
          href="/"
          style={{ animation: "exclusiveVanishAnim 3.2s ease-in-out infinite" }}
          className="text-2xl font-bold tracking-tight text-black exclusive-vanish-logo shrink-0"
        >
          Exclusive
        </Link>

        <nav className="hidden md:flex flex-1 items-center justify-center gap-9 lg:gap-12 text-[15px] px-4">
          {navLinks.map((item) => {
            const isActive = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`transition hover:text-[#DB4444] whitespace-nowrap ${
                  isActive
                    ? "underline underline-offset-8 decoration-2 text-black font-medium"
                    : "text-black"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-4 lg:gap-5 shrink-0">
          <div ref={searchContainerRef} className="relative hidden sm:block">
            <form
              onSubmit={handleSearchSubmit}
              className={`flex items-center rounded px-3.5 py-2 w-[230px] lg:w-[260px] transition ${
                isSearchOpen
                  ? "bg-white border border-black/25 shadow-sm"
                  : "bg-[#F5F5F5] border border-transparent focus-within:border-black/20"
              }`}
            >
              <input
                type="text"
                value={query}
                onFocus={() => {
                  setIsSearchOpen(true);
                  setIsUserMenuOpen(false);
                }}
                onChange={(e) => {
                  setQuery(e.target.value);
                  setIsSearchOpen(true);
                }}
                placeholder={animatedPlaceholder}
                aria-label="Search products"
                className="bg-transparent text-xs text-black placeholder:text-black/55 w-full outline-none"
              />
              {query && (
                <button
                  type="button"
                  aria-label="Clear search"
                  onClick={() => {
                    setQuery("");
                    setIsSearchOpen(true);
                  }}
                  className="text-black/45 hover:text-black text-xs px-1.5 transition"
                >
                  ✕
                </button>
              )}
              <button
                type="submit"
                aria-label="Search"
                className="text-black/80 hover:text-[#DB4444] transition ml-1"
              >
                <svg
                  viewBox="0 0 24 24"
                  className="w-4 h-4"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                >
                  <circle cx="11" cy="11" r="7" />
                  <line
                    x1="21"
                    y1="21"
                    x2="16.65"
                    y2="16.65"
                    strokeLinecap="round"
                  />
                </svg>
              </button>
            </form>

            {isSearchOpen && (
              <div className="absolute left-0 right-0 mt-1.5 bg-white border border-gray-200 rounded-md shadow-xl z-50 overflow-hidden">
                <div className="flex items-center gap-2 px-3.5 pt-3 pb-2.5 border-b border-gray-100 bg-white">
                  <button
                    type="button"
                    onClick={() => setActiveTab("products")}
                    className={`px-3.5 py-1.5 rounded text-xs font-medium transition ${
                      activeTab === "products"
                        ? "bg-[#DB4444] text-white"
                        : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                    }`}
                  >
                    Products ({matchedProducts.length})
                  </button>
                  <button
                    type="button"
                    onClick={() => setActiveTab("categories")}
                    className={`px-3.5 py-1.5 rounded text-xs font-medium transition ${
                      activeTab === "categories"
                        ? "bg-[#DB4444] text-white"
                        : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                    }`}
                  >
                    Categories ({matchedCategories.length})
                  </button>
                </div>

                <div className="max-h-[360px] overflow-y-auto divide-y divide-gray-100">
                  {activeTab === "products" ? (
                    matchedProducts.length > 0 ? (
                      matchedProducts.slice(0, 12).map((item) => {
                        const oldPriceVal = item.old ?? item.oldPrice;
                        const imgSrc = item.img || "/products/p1.png";

                        return (
                          <button
                            key={item.id}
                            type="button"
                            onClick={() => handleProductSelect(item.id)}
                            className="w-full px-3.5 py-2.5 flex items-center gap-3 text-left hover:bg-gray-50 transition"
                          >
                            <div className="w-12 h-12 rounded bg-[#F5F5F5] flex items-center justify-center shrink-0 overflow-hidden p-1">
                              <img
                                src={imgSrc}
                                alt={item.name}
                                className="max-h-full max-w-full object-contain"
                              />
                            </div>
                            <div className="min-w-0 flex-1">
                              <p className="text-xs sm:text-[13px] font-medium text-gray-900 line-clamp-1">
                                {item.name}
                              </p>
                              <div className="flex items-center gap-2 mt-0.5 text-xs">
                                <span className="font-semibold text-[#DB4444]">
                                  ${item.price}
                                </span>
                                {oldPriceVal &&
                                  Number(oldPriceVal) > Number(item.price) && (
                                    <span className="line-through text-gray-400">
                                      ${oldPriceVal}
                                    </span>
                                  )}
                              </div>
                            </div>
                          </button>
                        );
                      })
                    ) : (
                      <div className="py-8 px-4 text-center text-xs text-gray-500">
                        No products found for &liquor;{query}&rdquo;.
                      </div>
                    )
                  ) : matchedCategories.length > 0 ? (
                    matchedCategories.map((category) => (
                      <button
                        key={category}
                        type="button"
                        onClick={() => handleCategorySelect(category)}
                        className="w-full px-4 py-2.5 flex items-center justify-between text-left text-xs sm:text-[13px] text-gray-800 hover:bg-gray-50 hover:text-[#DB4444] transition"
                      >
                        <span className="font-medium">{category}</span>
                        <span className="text-[11px] text-gray-400">
                          Category →
                        </span>
                      </button>
                    ))
                  ) : (
                    <div className="py-8 px-4 text-center text-xs text-gray-500">
                      No categories found for &ldquo;{query}&rdquo;.
                    </div>
                  )}
                </div>

                <div className="border-t border-gray-100 bg-gray-50/70">
                  <button
                    type="button"
                    onClick={handleSeeAllResults}
                    className="w-full py-2.5 text-center text-xs font-medium text-[#DB4444] hover:bg-gray-100 transition"
                  >
                    See all results
                  </button>
                </div>
              </div>
            )}
          </div>

          <Link
            href="/wishlist"
            aria-label="Wishlist"
            className="relative text-black hover:text-[#DB4444] transition"
          >
            <svg
              viewBox="0 0 24 24"
              className="w-5 h-5"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
            >
              <path
                d="M12 20.5s-7.5-4.7-9.5-9.6C1.1 7.6 3.5 4.5 7 4.5c2 0 3.7 1 5 2.5 1.3-1.5 3-2.5 5-2.5 3.5 0 5.9 3.1 4.5 6.4-2 4.9-9.5 9.6-9.5 9.6Z"
                strokeLinejoin="round"
              />
            </svg>
            {wishlistCount > 0 && (
              <span className="absolute -top-2 -right-2.5 bg-[#DB4444] text-white text-[10px] font-medium w-4 h-4 rounded-full flex items-center justify-center">
                {wishlistCount}
              </span>
            )}
          </Link>

          <Link
            href="/cart"
            aria-label="Cart"
            className="relative text-black hover:text-[#DB4444] transition"
          >
            <svg
              viewBox="0 0 24 24"
              className="w-5 h-5"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
            >
              <circle cx="9" cy="20" r="1.5" />
              <circle cx="18" cy="20" r="1.5" />
              <path
                d="M2 3h3l2.4 11.5a2 2 0 0 0 2 1.5h8.8a2 2 0 0 0 2-1.6L22 7H6"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
            <span className="absolute -top-2 -right-2.5 bg-[#DB4444] text-white text-[10px] font-medium w-4 h-4 rounded-full flex items-center justify-center">
              {cartCount}
            </span>
          </Link>

          <div ref={userMenuRef} className="relative">
            <button
              type="button"
              aria-label="Account menu"
              aria-expanded={isUserMenuOpen}
              onClick={() => {
                setIsUserMenuOpen((prev) => !prev);
                setIsSearchOpen(false);
              }}
              className={`w-8 h-8 rounded-full flex items-center justify-center transition cursor-pointer ${
                isUserMenuOpen
                  ? "bg-[#DB4444] text-white"
                  : "text-black hover:bg-[#DB4444] hover:text-white"
              }`}
            >
              <svg
                viewBox="0 0 24 24"
                className="w-5 h-5"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
              >
                <circle cx="12" cy="8" r="4" />
                <path d="M4 20c0-3.5 3.6-6 8-6s8 2.5 8 6" strokeLinecap="round" />
              </svg>
            </button>

            {isUserMenuOpen && (
              <div
                style={{
                  background:
                    "linear-gradient(135deg, rgba(64, 58, 68, 0.92) 0%, rgba(44, 34, 42, 0.95) 55%, rgba(28, 22, 26, 0.97) 100%)",
                  backdropFilter: "blur(18px)",
                  WebkitBackdropFilter: "blur(18px)",
                }}
                className="absolute right-0 mt-2.5 w-[236px] rounded-md text-white shadow-2xl border border-white/10 py-3.5 px-4 z-50"
              >
                <div className="flex flex-col gap-3">
                  {userMenuItems.map((item) => (
                    <Link
                      key={item.label}
                      href={item.href}
                      onClick={() => setIsUserMenuOpen(false)}
                      className="flex items-center gap-3.5 py-1 text-[14px] text-white/95 hover:text-[#ff7b7b] transition"
                    >
                      {item.icon}
                      <span className="leading-snug">{item.label}</span>
                    </Link>
                  ))}

                  <button
                    type="button"
                    onClick={handleLogout}
                    className="flex items-center gap-3.5 py-1 text-[14px] text-white/95 hover:text-[#ff7b7b] transition text-left cursor-pointer"
                  >
                    <svg
                      viewBox="0 0 24 24"
                      className="w-5 h-5 shrink-0"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.75"
                    >
                      <path
                        d="M15 4H7a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h8"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                      <path
                        d="m11 16 4-4-4-4M15 12H3"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                    <span className="leading-snug">Logout</span>
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </header>
  );
}