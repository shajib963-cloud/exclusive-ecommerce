"use client";
import Link from "next/link";
import { useEffect, useMemo, useRef, useState } from "react";
import { products, categories } from "@/data/products";
import ProductCard from "@/components/ProductCard";
import SectionTitle from "@/components/SectionTitle";
import Services from "@/components/Services";
import { Chevron } from "@/components/Icons";

function useCountdown(seconds) {
  const [t, setT] = useState(seconds);
  useEffect(() => {
    const id = setInterval(() => setT((x) => (x > 0 ? x - 1 : seconds)), 1000);
    return () => clearInterval(id);
  }, [seconds]);
  return {
    d: Math.floor(t / 86400),
    h: Math.floor((t % 86400) / 3600),
    m: Math.floor((t % 3600) / 60),
    s: t % 60,
  };
}
const pad = (n) => String(n).padStart(2, "0");

const CATEGORY_SUB_OPTIONS = {
  "Woman's Fashion": [
    "Dresses & Tops",
    "Women's Bags",
    "Sunglasses",
    "Footwear",
  ],
  "Men's Fashion": [
    "Shirts & T-Shirts",
    "Trousers & Jeans",
    "Jackets & Hoodies",
    "Accessories",
  ],
  Electronics: [
    "Phone",
    "Computer",
    "SmartWatch",
    "Camera",
    "Headphones",
    "Gaming",
  ],
  "Home & Lifestyle": [
    "Home Decor",
    "Furniture & Lighting",
    "Kitchen & Dining",
    "Living Essentials",
  ],
  Medicine: [
    "First Aid & Care",
    "Vitamins & Supplements",
    "Wellness Essentials",
    "Daily Relief",
  ],
  "Sports & Outdoor": [
    "Fitness Gear",
    "Outdoor & Camping",
    "Sportswear",
    "Training Accessories",
  ],
  "Baby's & Toys": [
    "Action & Play Toys",
    "Learning & Puzzles",
    "Baby Care",
    "Kids Essentials",
  ],
  "Groceries & Pets": [
    "Pantry & Snacks",
    "Beverages",
    "Pet Food & Treats",
    "Pet Accessories",
  ],
  "Health & Beauty": [
    "Skincare",
    "Perfumes & Fragrances",
    "Hair & Body Care",
    "Beauty Tools",
  ],
};

function normalizeCategoryKey(value) {
  return String(value || "")
    .toLowerCase()
    .replace(/[^a-z0-9\s]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

const musicBannerSpeakerProduct = {
  id: "music-banner-boombox-speaker",
  title: "JBL Portable Wireless Speaker",
  name: "JBL Portable Wireless Speaker",
  price: 350,
  oldPrice: 420,
  category: "Electronics",
  image: "/products/music-banner.png",
  img: "/products/music-banner.png",
  rating: 4.9,
  reviews: 128,
};

const heroSlides = [
  {
    series: "iPhone 18 Series",
    headlineLine1: "Apple Event",
    headlineLine2: "Live Showcase",
    img: "/products/apple-event.png",
    alt: "Apple Event iPhone 18 Series",
    href: "/shop?cat=Electronics",
  },
  {
    series: "iPhone 18",
    headlineLine1: "Introducing the",
    headlineLine2: "New iPhone 18",
    img: "/products/Introducing-the-new-iPhone-18.png",
    alt: "Introducing the new iPhone 18",
    href: "/shop?cat=Electronics",
  },
  {
    series: "iPhone 18 Pro",
    headlineLine1: "iPhone 18 Pro",
    headlineLine2: "Next-Gen Power",
    img: "/products/iPhone18Pro.png",
    alt: "iPhone 18 Pro",
    href: "/shop?cat=Electronics",
  },
  {
    series: "iPhone 18 Pro Camera",
    headlineLine1: "Pro Camera",
    headlineLine2: "Major Upgrade",
    img: "/products/iphone-18-pro-camera-upgrade.png",
    alt: "iPhone 18 Pro Camera Upgrade",
    href: "/shop?cat=Electronics",
  },
];

const cats = [
  {
    name: "Phones",
    href: "/shop?cat=Electronics&sub=Phone",
    icon: (
      <svg viewBox="0 0 56 56" className="w-12 h-12" fill="none" stroke="currentColor" strokeWidth="2.2">
        <rect x="17" y="7" width="22" height="42" rx="4" />
        <line x1="25" y1="12" x2="31" y2="12" strokeLinecap="round" />
        <circle cx="28" cy="43" r="1.5" fill="currentColor" stroke="none" />
      </svg>
    ),
  },
  {
    name: "Computers",
    href: "/shop?cat=Electronics&sub=Computer",
    icon: (
      <svg viewBox="0 0 56 56" className="w-12 h-12" fill="none" stroke="currentColor" strokeWidth="2.2">
        <rect x="9" y="10" width="38" height="27" rx="3" />
        <line x1="22" y1="45" x2="34" y2="45" strokeLinecap="round" />
        <line x1="28" y1="37" x2="28" y2="45" />
      </svg>
    ),
  },
  {
    name: "SmartWatch",
    href: "/shop?cat=Electronics&sub=SmartWatch",
    icon: (
      <svg viewBox="0 0 56 56" className="w-12 h-12" fill="none" stroke="currentColor" strokeWidth="2.2">
        <rect x="17" y="15" width="22" height="26" rx="6" />
        <path d="M22 15V9h12v6" />
        <path d="M22 41v6h12v-6" />
        <line x1="24" y1="25" x2="24" y2="31" strokeLinecap="round" />
        <line x1="28" y1="23" x2="28" y2="33" strokeLinecap="round" />
        <line x1="32" y1="26" x2="32" y2="30" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    name: "Camera",
    href: "/shop?cat=Electronics&sub=Camera",
    icon: (
      <svg viewBox="0 0 56 56" className="w-12 h-12" fill="none" stroke="currentColor" strokeWidth="2.2">
        <path d="M10 21a4 4 0 0 1 4-4h5l3-4h12l3 4h5a4 4 0 0 1 4 4v20a4 4 0 0 1-4 4H14a4 4 0 0 1-4-4V21Z" />
        <circle cx="28" cy="31" r="7" />
        <circle cx="28" cy="31" r="2.2" fill="currentColor" stroke="none" />
      </svg>
    ),
  },
  {
    name: "HeadPhones",
    href: "/shop?cat=Electronics&sub=Headphones",
    icon: (
      <svg viewBox="0 0 56 56" className="w-12 h-12" fill="none" stroke="currentColor" strokeWidth="2.2">
        <path d="M12 31v-3a16 16 0 0 1 32 0v3" />
        <rect x="9" y="29" width="7" height="13" rx="3" />
        <rect x="40" y="29" width="7" height="13" rx="3" />
      </svg>
    ),
  },
  {
    name: "Gaming",
    href: "/shop?cat=Electronics&sub=Gaming",
    icon: (
      <svg viewBox="0 0 56 56" className="w-12 h-12" fill="none" stroke="currentColor" strokeWidth="2.2">
        <path d="M14 20h28a6 6 0 0 1 6 6v10a6 6 0 0 1-6 6H14a6 6 0 0 1-6-6V26a6 6 0 0 1 6-6Z" />
        <line x1="19" y1="28" x2="19" y2="34" strokeLinecap="round" />
        <line x1="16" y1="31" x2="22" y2="31" strokeLinecap="round" />
        <circle cx="35" cy="28" r="1.3" fill="currentColor" stroke="none" />
        <circle cx="39" cy="31" r="1.3" fill="currentColor" stroke="none" />
        <circle cx="35" cy="34" r="1.3" fill="currentColor" stroke="none" />
        <circle cx="31" cy="31" r="1.3" fill="currentColor" stroke="none" />
      </svg>
    ),
  },
];

function SliderArrows({ onPrev, onNext }) {
  return (
    <div className="flex items-center gap-2.5">
      <button
        type="button"
        onClick={onPrev}
        aria-label="Previous items"
        className="w-10 h-10 rounded-full bg-black/5 text-black flex items-center justify-center hover:bg-[#7A0026] hover:text-white active:scale-95 transition-all duration-200 cursor-pointer"
      >
        <span className="text-base leading-none">←</span>
      </button>
      <button
        type="button"
        onClick={onNext}
        aria-label="Next items"
        className="w-10 h-10 rounded-full bg-black/5 text-black flex items-center justify-center hover:bg-[#7A0026] hover:text-white active:scale-95 transition-all duration-200 cursor-pointer"
      >
        <span className="text-base leading-none">→</span>
      </button>
    </div>
  );
}

export default function Home() {
  const c = useCountdown(3 * 86400 + 23 * 3600 + 19 * 60 + 56);
  const b = useCountdown(23 * 3600 + 5 * 60 + 59);
  const [slideIdx, setSlideIdx] = useState(0);
  const [paused, setPaused] = useState(false);
  const [isHolding, setIsHolding] = useState(false);
  const [hoveredCat, setHoveredCat] = useState(null);
  const [flashStart, setFlashStart] = useState(0);
  const [catStart, setCatStart] = useState(0);
  const [exploreTopStart, setExploreTopStart] = useState(0);
  const [exploreBottomStart, setExploreBottomStart] = useState(4);

  const heroBoxRef = useRef(null);
  const pointerStartX = useRef(null);
  const hasSwipedInGesture = useRef(false);
  const draggedDistance = useRef(0);

  const categorySubMap = useMemo(() => {
    const map = {};
    const list = Array.isArray(products) ? products : [];

    (Array.isArray(categories) ? categories : []).forEach((catName) => {
      const normCat = normalizeCategoryKey(catName);
      const tokens = normCat
        .split(" ")
        .filter((t) => t.length > 2 && !["and", "the", "for"].includes(t));

      const matched = list.filter((item) => {
        const itemCat = normalizeCategoryKey(item?.category);
        const itemSub = normalizeCategoryKey(item?.subCategory);
        const itemComp = normalizeCategoryKey(item?.component);
        const combined = `${itemCat} ${itemSub} ${itemComp}`;
        if (itemCat.includes(normCat) || normCat.includes(itemCat)) return true;
        return tokens.some((token) => combined.includes(token));
      });

      const fromData = [];
      matched.forEach((item) => {
        if (item?.subCategory && String(item.subCategory).trim()) {
          fromData.push(String(item.subCategory).trim());
        }
        if (item?.component && String(item.component).trim()) {
          fromData.push(String(item.component).trim());
        }
      });

      const fallback = CATEGORY_SUB_OPTIONS[catName] || [
        "Featured Items",
        "New Arrivals",
        "Best Sellers",
        "Special Offers",
      ];

      map[catName] = Array.from(new Set([...fromData, ...fallback]));
    });

    return map;
  }, []);

  const goNext = () => {
    setSlideIdx((prev) => (prev + 1) % heroSlides.length);
  };

  const goPrev = () => {
    setSlideIdx((prev) => (prev - 1 + heroSlides.length) % heroSlides.length);
  };

  const flashVisibleCount = Math.min(4, products.length);
  const flashProducts =
    products.length > 0
      ? Array.from({ length: flashVisibleCount }, (_, idx) => {
          return products[(flashStart + idx) % products.length];
        })
      : [];

  const handleFlashPrev = () => {
    if (products.length <= 1) return;
    setFlashStart((prev) => (prev - 1 + products.length) % products.length);
  };

  const handleFlashNext = () => {
    if (products.length <= 1) return;
    setFlashStart((prev) => (prev + 1) % products.length);
  };

  const orderedCats =
    cats.length > 0
      ? Array.from({ length: cats.length }, (_, idx) => {
          return cats[(catStart + idx) % cats.length];
        })
      : [];

  const handleCatPrev = () => {
    if (cats.length <= 1) return;
    setCatStart((prev) => (prev - 1 + cats.length) % cats.length);
  };

  const handleCatNext = () => {
    if (cats.length <= 1) return;
    setCatStart((prev) => (prev + 1) % cats.length);
  };

  const explorePool =
    products.length > 8
      ? [...products.slice(8), musicBannerSpeakerProduct]
      : [...products, musicBannerSpeakerProduct];

  const topRowCount = Math.min(4, explorePool.length);
  const bottomRowCount = Math.min(4, explorePool.length);

  const exploreTopRow =
    explorePool.length > 0
      ? Array.from({ length: topRowCount }, (_, idx) => {
          return explorePool[(exploreTopStart + idx) % explorePool.length];
        })
      : [];

  const exploreBottomRow =
    explorePool.length > 0
      ? Array.from({ length: bottomRowCount }, (_, idx) => {
          return explorePool[(exploreBottomStart + idx) % explorePool.length];
        })
      : [];

  const handleExploreTopPrev = () => {
    if (explorePool.length <= 1) return;
    setExploreTopStart((prev) => (prev - 1 + explorePool.length) % explorePool.length);
  };

  const handleExploreTopNext = () => {
    if (explorePool.length <= 1) return;
    setExploreTopStart((prev) => (prev + 1) % explorePool.length);
  };

  const handleExploreBottomPrev = () => {
    if (explorePool.length <= 1) return;
    setExploreBottomStart((prev) => (prev - 1 + explorePool.length) % explorePool.length);
  };

  const handleExploreBottomNext = () => {
    if (explorePool.length <= 1) return;
    setExploreBottomStart((prev) => (prev + 1) % explorePool.length);
  };

  useEffect(() => {
    if (paused || isHolding) return;
    const timer = setInterval(() => {
      goNext();
    }, 3200);
    return () => clearInterval(timer);
  }, [paused, isHolding]);

  const handlePointerDown = (e) => {
    if (e.target.closest("a, button")) return;
    setIsHolding(true);
    pointerStartX.current = e.clientX;
    hasSwipedInGesture.current = false;
    draggedDistance.current = 0;
  };

  const handlePointerMove = (e) => {
    if (!isHolding || pointerStartX.current === null || hasSwipedInGesture.current) {
      return;
    }

    const totalDelta = e.clientX - pointerStartX.current;
    draggedDistance.current = Math.abs(totalDelta);

    const swipeThreshold = 50;
    if (totalDelta <= -swipeThreshold) {
      hasSwipedInGesture.current = true;
      goNext();
    } else if (totalDelta >= swipeThreshold) {
      hasSwipedInGesture.current = true;
      goPrev();
    }
  };

  const endHold = () => {
    setIsHolding(false);
    pointerStartX.current = null;
    hasSwipedInGesture.current = false;
    setTimeout(() => {
      draggedDistance.current = 0;
    }, 50);
  };

  const currentSlide = heroSlides[slideIdx];
  const activeSubOptions = hoveredCat ? categorySubMap[hoveredCat] || [] : [];

  return (
    <div className="bg-[#F3F3F4]">
      {/* Hero */}
      <section className="wrap grid lg:grid-cols-[230px_1fr] gap-8">
        <div
          className="relative hidden lg:block pt-9 pr-4 border-r border-black/15"
          onMouseLeave={() => setHoveredCat(null)}
        >
          <ul className="flex flex-col gap-2 text-[15px]">
            {categories.map((x) => {
              const isOpen = hoveredCat === x;
              return (
                <li
                  key={x}
                  onMouseEnter={() => setHoveredCat(x)}
                  className="relative"
                >
                  <Link
                    href={`/shop?cat=${encodeURIComponent(x)}`}
                    className={`group flex justify-between items-center py-1.5 px-2.5 -mx-2.5 rounded-md transition-all duration-200 ${
                      isOpen
                        ? "text-[#7A0026] bg-[#7A0026]/8 font-medium"
                        : "text-black/85 hover:text-[#7A0026] hover:bg-[#7A0026]/8"
                    }`}
                  >
                    <span className="transition-transform duration-200 group-hover:translate-x-1">
                      {x}
                    </span>
                    <span
                      className={`transition-all duration-200 ${
                        isOpen
                          ? "text-[#7A0026] translate-x-1"
                          : "text-black/60 group-hover:text-[#7A0026] group-hover:translate-x-1"
                      }`}
                    >
                      <Chevron />
                    </span>
                  </Link>

                  {isOpen && (
                    <div
                      onMouseEnter={() => setHoveredCat(x)}
                      className="absolute top-0 left-full ml-1 w-[235px] bg-white border border-black/15 rounded-md shadow-xl p-3 z-50"
                    >
                      <div className="flex items-center justify-between pb-2 mb-2 border-b border-black/10">
                        <span className="text-xs font-semibold text-[#7A0026]">
                          {x}
                        </span>
                        <Link
                          href={`/shop?cat=${encodeURIComponent(x)}`}
                          onClick={() => setHoveredCat(null)}
                          className="text-[11px] text-black/60 hover:text-[#7A0026]"
                        >
                          All →
                        </Link>
                      </div>
                      <ul className="flex flex-col gap-1">
                        {activeSubOptions.map((sub) => (
                          <li key={sub}>
                            <Link
                              href={`/shop?cat=${encodeURIComponent(x)}&sub=${encodeURIComponent(sub)}`}
                              onClick={() => setHoveredCat(null)}
                              className="flex items-center justify-between px-2.5 py-1.5 rounded text-[13px] text-black/85 hover:bg-[#F5F5F5] hover:text-[#7A0026] transition"
                            >
                              <span>{sub}</span>
                              <span className="text-xs text-black/40">›</span>
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </li>
              );
            })}
          </ul>
        </div>

        <div
          ref={heroBoxRef}
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => {
            setPaused(false);
            if (isHolding) endHold();
          }}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={endHold}
          onPointerCancel={endHold}
          className={`mt-10 bg-black text-white rounded flex flex-col md:flex-row items-center justify-between gap-6 px-8 md:px-14 py-8 min-h-[344px] relative overflow-hidden select-none touch-pan-y ${
            isHolding ? "cursor-grabbing" : "cursor-grab"
          }`}
        >
          <div className="z-10 max-w-[340px] shrink-0 transition-all duration-300">
            <p className="flex items-center gap-3 mb-4 text-sm md:text-base font-medium text-white/95">
              <span className="inline-block w-2.5 h-2.5 rounded-full bg-[#7A0026]" />
              <span>{currentSlide.series}</span>
            </p>
            <h1 className="text-3xl md:text-5xl font-semibold leading-tight tracking-wide">
              {currentSlide.headlineLine1}
              <br />
              {currentSlide.headlineLine2}
            </h1>
            <Link
              href={currentSlide.href}
              onClick={(e) => {
                if (draggedDistance.current > 8) e.preventDefault();
              }}
              draggable={false}
              className="inline-flex items-center gap-2 mt-6 underline underline-offset-8 hover:text-[#7A0026] transition"
            >
              Shop Now →
            </Link>
          </div>

          <div className="relative w-full md:flex-1 h-[260px] md:h-[300px] flex items-center justify-center z-10">
            {currentSlide.img && (
              <img
                key={currentSlide.img}
                src={currentSlide.img}
                alt={currentSlide.alt || currentSlide.headlineLine1 || "iPhone 18"}
                draggable={false}
                className="max-h-full max-w-full w-auto h-auto object-contain object-center transition-all duration-300 pointer-events-none"
              />
            )}
          </div>

          <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-3 z-20">
            {heroSlides.map((s, i) => (
              <button
                key={s.series}
                type="button"
                aria-label={s.series}
                onClick={() => setSlideIdx(i)}
                className={`w-3 h-3 rounded-full transition ${
                  i === slideIdx
                    ? "bg-[#7A0026] ring-2 ring-white scale-110"
                    : "bg-white/50 hover:bg-white/80"
                }`}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Flash sales */}
      <section className="wrap mt-24 pb-14 border-b border-black/20">
        <SectionTitle tag="Today's" title="Flash Sales">
          <div className="hidden md:flex items-end gap-6 mr-auto ml-16">
            {[
              ["Days", c.d],
              ["Hours", c.h],
              ["Minutes", c.m],
              ["Seconds", c.s],
            ].map(([l, v], i) => (
              <div key={l} className="flex items-end gap-4">
                <div>
                  <div className="text-xs font-medium">{l}</div>
                  <div className="text-3xl font-bold">{pad(v)}</div>
                </div>
                {i < 3 && <span className="text-brand text-2xl pb-1">:</span>}
              </div>
            ))}
          </div>
          <SliderArrows onPrev={handleFlashPrev} onNext={handleFlashNext} />
        </SectionTitle>
        <div
          key={flashStart}
          className="grid grid-cols-2 lg:grid-cols-4 gap-8 transition-all duration-300"
        >
          {flashProducts.map((p, idx) => (
            <ProductCard key={`${p.id}-${flashStart}-${idx}`} p={p} />
          ))}
        </div>
        <div className="text-center mt-14">
          <Link href="/shop" className="btn-red inline-block">
            View All Products
          </Link>
        </div>
      </section>

      {/* Categories */}
      <section className="wrap mt-20 pb-16 border-b border-black/20">
        <SectionTitle tag="Categories" title="Browse By Category">
          <SliderArrows onPrev={handleCatPrev} onNext={handleCatNext} />
        </SectionTitle>
        <div
          key={catStart}
          className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-7 transition-all duration-300"
        >
          {orderedCats.map((item) => (
            <Link
              key={item.name}
              href={item.href}
              className="rounded h-[145px] border border-black/25 bg-[#F3F3F4] text-black flex flex-col items-center justify-center gap-3.5 transition hover:bg-[#7A0026] hover:text-white hover:border-[#7A0026] active:bg-[#F3F3F4] active:text-black active:border-black/25"
            >
              <span className="flex items-center justify-center">{item.icon}</span>
              <span className="text-sm font-normal">{item.name}</span>
            </Link>
          ))}
        </div>
      </section>

      {/* Best selling */}
      <section className="wrap mt-20">
        <SectionTitle tag="This Month" title="Best Selling Products">
          <Link href="/shop" className="btn-red !px-12 !py-3">
            View All
          </Link>
        </SectionTitle>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
          {products.slice(4, 8).map((p) => (
            <ProductCard key={p.id} p={p} />
          ))}
        </div>
      </section>

      {/* Banner */}
      <section className="wrap mt-20">
        <div className="bg-black text-white rounded p-10 md:p-14 grid md:grid-cols-2 items-center min-h-[500px]">
          <div>
            <p className="text-green2 font-semibold mb-6">Categories</p>
            <h2 className="text-4xl md:text-5xl font-semibold leading-snug tracking-wide">
              Enhance Your<br />Music Experience
            </h2>
            <div className="flex gap-6 my-8">
              {[
                ["Hours", b.h],
                ["Days", 5],
                ["Minutes", b.m],
                ["Seconds", b.s],
              ].map(([l, v]) => (
                <div
                  key={l}
                  className="w-16 h-16 rounded-full bg-white text-black flex flex-col items-center justify-center leading-tight"
                >
                  <b>{pad(v)}</b>
                  <span className="text-[10px]">{l}</span>
                </div>
              ))}
            </div>
            <Link
              href="/shop?cat=Electronics"
              className="inline-block bg-green2 text-white px-12 py-4 rounded hover:opacity-90 transition"
            >
              Buy Now!
            </Link>
          </div>
          <div className="relative flex items-center justify-center">
            <div
              className="pointer-events-none absolute h-[320px] w-[480px] rounded-full bg-white/30 blur-[110px]"
              aria-hidden="true"
            />
            <img
              src={musicBannerSpeakerProduct.img}
              alt={musicBannerSpeakerProduct.name}
              className="relative z-10 w-full max-h-[380px] object-contain"
            />
          </div>
        </div>
      </section>

      {/* Explore */}
      <section className="wrap mt-20">
        <SectionTitle tag="Our Products" title="Explore Our Products">
          <SliderArrows onPrev={handleExploreTopPrev} onNext={handleExploreTopNext} />
        </SectionTitle>

        <div
          key={exploreTopStart}
          className="grid grid-cols-2 lg:grid-cols-4 gap-8 transition-all duration-300"
        >
          {exploreTopRow.map((p, i) => (
            <ProductCard key={`${p.id}-top-${exploreTopStart}-${i}`} p={p} colors={false} />
          ))}
        </div>

        <div className="mt-12">
          <div className="flex items-center justify-between mb-6">
            <span className="text-sm font-medium text-black/60">Featured Selection</span>
            <SliderArrows onPrev={handleExploreBottomPrev} onNext={handleExploreBottomNext} />
          </div>

          <div
            key={exploreBottomStart}
            className="grid grid-cols-2 lg:grid-cols-4 gap-8 transition-all duration-300"
          >
            {exploreBottomRow.map((p, i) => (
              <ProductCard key={`${p.id}-bottom-${exploreBottomStart}-${i}`} p={p} colors={true} />
            ))}
          </div>
        </div>

        <div className="text-center mt-14">
          <Link href="/shop" className="btn-red inline-block">
            View All Products
          </Link>
        </div>
      </section>

      {/* New arrival */}
      <section className="wrap mt-24">
        <SectionTitle tag="Featured" title="New Arrival" />
        <div className="grid md:grid-cols-2 gap-8">
          <Tile
            className="md:row-span-2 min-h-[600px]"
            i="/products/ps5.png"
            t="PlayStation 5"
            d="Black and White version of the PS5 coming out on sale."
            category="Electronics"
          />
          <Tile
            blend
            i="/products/womencollection.png"
            t="Women's Collections"
            d="Featured woman collections that give you another vibe."
            category="Woman's Fashion"
          />
          <div className="grid grid-cols-2 gap-8">
            <Tile
              i="/products/speakers.png"
              t="Speakers"
              d="Amazon wireless speakers"
              category="Electronics"
            />
            <Tile
              i="/products/perfume.png"
              t="Perfume"
              d="GUCCI INTENSE OUD EDP"
              category="Health & Beauty"
            />
          </div>
        </div>
      </section>
      <Services />
    </div>
  );
}

function Tile({ i, t, d, category = "", className = "", blend = false }) {
  const targetHref = category
    ? `/shop?cat=${encodeURIComponent(category)}`
    : "/shop";

  const handleImgError = (e) => {
    const src = e.currentTarget.getAttribute("src") || "";
    if (src.endsWith(".png")) {
      e.currentTarget.setAttribute("src", src.replace(/\.png$/, ".svg"));
    }
  };

  return (
    <div
      className={`group bg-black text-white rounded relative flex items-end p-8 min-h-[284px] overflow-hidden ${className}`}
    >
      <Link
        href={targetHref}
        aria-label={`${t} - ${category || "Shop"}`}
        className="absolute inset-0 z-10"
      />
      {blend ? (
        <>
          <img
            src={i}
            alt={t}
            onError={handleImgError}
            className="absolute inset-0 h-full w-full object-cover object-center opacity-90 transition-transform duration-500 group-hover:scale-105 pointer-events-none"
            style={{
              WebkitMaskImage:
                "radial-gradient(ellipse 72% 76% at 62% 52%, #000 38%, rgba(0,0,0,0.55) 68%, transparent 100%)",
              maskImage:
                "radial-gradient(ellipse 72% 76% at 62% 52%, #000 38%, rgba(0,0,0,0.55) 68%, transparent 100%)",
            }}
          />
          <div
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                "linear-gradient(90deg, rgba(0,0,0,0.92) 0%, rgba(0,0,0,0.55) 45%, rgba(0,0,0,0.15) 75%, rgba(0,0,0,0.7) 100%), linear-gradient(180deg, rgba(0,0,0,0.75) 0%, transparent 25%, transparent 78%, rgba(0,0,0,0.85) 100%)",
            }}
          />
        </>
      ) : (
        <img
          src={i}
          alt={t}
          onError={handleImgError}
          className="absolute inset-0 m-auto max-h-[75%] max-w-[75%] object-contain transition-transform duration-500 group-hover:scale-105 pointer-events-none"
        />
      )}
      <div className="relative z-20 max-w-[242px] pointer-events-none">
        <h3 className="text-2xl font-semibold mb-2">{t}</h3>
        <p className="text-sm mb-3">{d}</p>
        <Link
          href={targetHref}
          className="pointer-events-auto inline-block font-medium underline underline-offset-4 hover:text-[#7A0026] transition"
        >
          Shop Now
        </Link>
      </div>
    </div>
  );
}