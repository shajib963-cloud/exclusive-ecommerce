"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { usePathname, useRouter } from "next/navigation";

const TYPING_PHRASES = [
  "What are you looking for?",
  "Search western dresses...",
  "Search mechanical keyboards...",
  "Search wireless speakers...",
];

const CART_STORAGE_KEY = "exclusive_cart_items";
const LEGACY_CART_KEY = "cart";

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

export default function Navbar() {
  const pathname = usePathname();
  const router = useRouter();

  const [query, setQuery] = useState("");
  const [phraseIndex, setPhraseIndex] = useState(0);
  const [charIndex, setCharIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);
  const [cartCount, setCartCount] = useState(0);

  useEffect(() => {
    const syncCart = () => {
      setCartCount(getCartTotalCountFromStorage());
    };

    syncCart();
    window.addEventListener("cartUpdated", syncCart);
    window.addEventListener("cart-updated", syncCart);
    window.addEventListener("storage", syncCart);
    window.addEventListener("focus", syncCart);
    return () => {
      window.removeEventListener("cartUpdated", syncCart);
      window.removeEventListener("cart-updated", syncCart);
      window.removeEventListener("storage", syncCart);
      window.removeEventListener("focus", syncCart);
    };
  }, [pathname]);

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

  const animatedPlaceholder =
    TYPING_PHRASES[phraseIndex].slice(0, charIndex) + "|";

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    const trimmed = query.trim();
    if (trimmed) {
      router.push(`/shop?q=${encodeURIComponent(trimmed)}`);
    } else {
      router.push("/shop");
    }
  };

  const navLinks = [
    { label: "Home", href: "/" },
    { label: "Contact", href: "/contact" },
    { label: "About", href: "/about" },
    { label: "Sign Up", href: "/signup" },
  ];

  return (
    <header className="w-full bg-white border-b border-black/15 sticky top-0 z-40">
      <style jsx>{`
        @keyframes exclusiveVanishCome {
          0%,
          55% {
            opacity: 1;
            transform: translateY(0px);
            filter: blur(0px);
          }
          72% {
            opacity: 0.12;
            transform: translateY(-4px);
            filter: blur(2px);
          }
          76% {
            opacity: 0.12;
            transform: translateY(4px);
            filter: blur(2px);
          }
          100% {
            opacity: 1;
            transform: translateY(0px);
            filter: blur(0px);
          }
        }

        .exclusive-vanish-anim {
          display: inline-block;
          animation: exclusiveVanishCome 3.8s ease-in-out infinite;
        }
      `}</style>

      <div className="wrap h-20 flex items-center justify-between gap-6">
        <Link
          href="/"
          className="text-2xl font-bold tracking-tight text-black exclusive-vanish-anim shrink-0"
        >
          Exclusive
        </Link>

        <nav className="hidden md:flex items-center gap-8 text-[15px]">
          {navLinks.map((item) => {
            const isActive = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`transition hover:text-[#DB4444] ${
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

        <div className="flex items-center gap-5">
          <form
            onSubmit={handleSearchSubmit}
            className="hidden sm:flex items-center bg-[#F5F5F5] rounded px-4 py-2 w-[240px] lg:w-[270px] border border-transparent focus-within:border-black/20 transition"
          >
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={animatedPlaceholder}
              aria-label="Search products"
              className="bg-transparent text-xs text-black placeholder:text-black/55 w-full outline-none"
            />
            <button
              type="submit"
              aria-label="Search"
              className="text-black/80 hover:text-[#DB4444] transition ml-2"
            >
              <svg
                viewBox="0 0 24 24"
                className="w-4 h-4"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
              >
                <circle cx="11" cy="11" r="7" />
                <line x1="21" y1="21" x2="16.65" y2="16.65" strokeLinecap="round" />
              </svg>
            </button>
          </form>

          <Link
            href="/wishlist"
            aria-label="Wishlist"
            className="text-black hover:text-[#DB4444] transition"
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

          <Link
            href="/account"
            aria-label="Account"
            className="text-black hover:text-[#DB4444] transition"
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
          </Link>
        </div>
      </div>
    </header>
  );
}