"use client";
import { Suspense, useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { products as baseProducts } from "@/data/products";
import ProductCard from "@/components/ProductCard";

const CATEGORY_LIST = [
  "Woman's Fashion",
  "Men's Fashion",
  "Electronics",
  "Home & Lifestyle",
  "Medicine",
  "Sports & Outdoor",
  "Baby's & Toys",
  "Groceries & Pets",
  "Health & Beauty",
];

const BRANDS_BY_CATEGORY = {
  Electronics: ["All", "Apple", "Asus", "A4Tech", "Corsair"],
  "Woman's Fashion": ["All", "Zara", "Mango", "H&M", "Vero Moda"],
  "Men's Fashion": ["All", "Levi's", "Nike", "Jack & Jones", "Adidas"],
};

const categoryProducts = [
  // Woman's Fashion
  { id: 301, name: "Floral Pleated Midi Western Dress", price: 54, oldPrice: 68, cat: "Woman's Fashion", brand: "Zara", img: "/products/p6.png", rating: 5, reviews: 88, inStock: true, badge: "-20%" },
  { id: 302, name: "Belted Satin Wrap Evening Dress", price: 65, oldPrice: 80, cat: "Woman's Fashion", brand: "Mango", img: "/products/p6.png", rating: 5, reviews: 64, inStock: true },
  { id: 303, name: "Ruffle Sleeve A-Line Western Maxi", price: 59, oldPrice: null, cat: "Woman's Fashion", brand: "H&M", img: "/products/p6.png", rating: 4, reviews: 52, inStock: true },
  { id: 304, name: "Off-Shoulder Ribbed Knit Bodycon Dress", price: 42, oldPrice: 52, cat: "Woman's Fashion", brand: "Vero Moda", img: "/products/p6.png", rating: 4, reviews: 47, inStock: true },
  { id: 305, name: "Denim Shirt Western Dress with Belt", price: 49, oldPrice: 60, cat: "Woman's Fashion", brand: "Zara", img: "/products/p6.png", rating: 5, reviews: 73, inStock: true },
  { id: 306, name: "Chiffon Polka Dot Fit & Flare Dress", price: 46, oldPrice: null, cat: "Woman's Fashion", brand: "Mango", img: "/products/p6.png", rating: 4, reviews: 39, inStock: true },
  { id: 307, name: "Square Neck Linen Summer Western Dress", price: 38, oldPrice: 48, cat: "Woman's Fashion", brand: "H&M", img: "/products/p6.png", rating: 5, reviews: 91, inStock: true },
  { id: 308, name: "Layered Tiered Boho Western Dress", price: 58, oldPrice: 70, cat: "Woman's Fashion", brand: "Vero Moda", img: "/products/p6.png", rating: 4, reviews: 44, inStock: false },

  // Men's Fashion
  { id: 311, name: "Slim Fit Casual Oxford Shirt", price: 44, oldPrice: 55, cat: "Men's Fashion", brand: "Levi's", img: "/products/p7.png", rating: 5, reviews: 105, inStock: true, badge: "-20%" },
  { id: 312, name: "Men's Classic Crewneck Cotton Tee", price: 25, oldPrice: 32, cat: "Men's Fashion", brand: "Nike", img: "/products/p7.png", rating: 4, reviews: 132, inStock: true },
  { id: 313, name: "Stretch Chino Formal & Casual Trousers", price: 52, oldPrice: null, cat: "Men's Fashion", brand: "Jack & Jones", img: "/products/p7.png", rating: 5, reviews: 78, inStock: true },
  { id: 314, name: "Lightweight Zip-Up Bomber Jacket", price: 79, oldPrice: 95, cat: "Men's Fashion", brand: "Adidas", img: "/products/p7.png", rating: 5, reviews: 89, inStock: true },
  { id: 315, name: "Men's Regular Tapered Denim Jeans", price: 64, oldPrice: 75, cat: "Men's Fashion", brand: "Levi's", img: "/products/p7.png", rating: 4, reviews: 118, inStock: true },
  { id: 316, name: "Athletic Dri-Fit Polo T-Shirt", price: 36, oldPrice: null, cat: "Men's Fashion", brand: "Nike", img: "/products/p7.png", rating: 4, reviews: 61, inStock: true },
  { id: 317, name: "Brushed Fleece Pullover Hoodie", price: 56, oldPrice: 68, cat: "Men's Fashion", brand: "Jack & Jones", img: "/products/p7.png", rating: 5, reviews: 95, inStock: true },
  { id: 318, name: "Smart Linen Blend Resort Shirt", price: 47, oldPrice: null, cat: "Men's Fashion", brand: "Adidas", img: "/products/p7.png", rating: 4, reviews: 43, inStock: false },

  // Electronics
  { id: 201, name: "Apple Magic Keyboard - US English", price: 149, oldPrice: 179, cat: "Electronics", brand: "Apple", img: "/products/p2.png", rating: 5, reviews: 94, inStock: true, badge: "Save $30" },
  { id: 202, name: "Apple Magic Keyboard with Touch ID", price: 199, oldPrice: 229, cat: "Electronics", brand: "Apple", img: "/products/p2.png", rating: 5, reviews: 112, inStock: true, badge: "New" },
  { id: 203, name: "Apple Magic Wireless Keyboard Pro", price: 169, oldPrice: null, cat: "Electronics", brand: "Apple", img: "/products/p2.png", rating: 4, reviews: 68, inStock: false },
  { id: 204, name: "Apple Magic Keyboard with Numeric Keypad", price: 189, oldPrice: 210, cat: "Electronics", brand: "Apple", img: "/products/p2.png", rating: 5, reviews: 81, inStock: true },
  { id: 205, name: "ASUS ROG Strix Scope II 96 Wireless", price: 179, oldPrice: 199, cat: "Electronics", brand: "Asus", img: "/products/p2.png", rating: 5, reviews: 145, inStock: true, badge: "-10%" },
  { id: 206, name: "ASUS TUF Gaming K1 RGB Keyboard", price: 79, oldPrice: 95, cat: "Electronics", brand: "Asus", img: "/products/p2.png", rating: 4, reviews: 210, inStock: true },
  { id: 207, name: "ASUS ROG Azoth 75% Custom Mechanical", price: 249, oldPrice: 279, cat: "Electronics", brand: "Asus", img: "/products/p2.png", rating: 5, reviews: 173, inStock: true },
  { id: 208, name: "ASUS ROG Falchion RX Low Profile", price: 159, oldPrice: null, cat: "Electronics", brand: "Asus", img: "/products/p2.png", rating: 4, reviews: 59, inStock: true },
  { id: 209, name: "A4Tech Bloody B820R Optical Mechanical", price: 69, oldPrice: 85, cat: "Electronics", brand: "A4Tech", img: "/products/p2.png", rating: 4, reviews: 320, inStock: true, badge: "Hot" },
  { id: 210, name: "A4Tech Bloody S510R RGB Gaming Keyboard", price: 55, oldPrice: null, cat: "Electronics", brand: "A4Tech", img: "/products/p2.png", rating: 4, reviews: 190, inStock: true },
  { id: 211, name: "A4Tech FB35C Wireless Multi-Device", price: 39, oldPrice: 49, cat: "Electronics", brand: "A4Tech", img: "/products/p2.png", rating: 5, reviews: 244, inStock: true },
  { id: 212, name: "A4Tech KV-300H Slim USB Keyboard", price: 29, oldPrice: null, cat: "Electronics", brand: "A4Tech", img: "/products/p2.png", rating: 4, reviews: 156, inStock: false },
  { id: 213, name: "Corsair K70 RGB PRO Mechanical Gaming", price: 169, oldPrice: 199, cat: "Electronics", brand: "Corsair", img: "/products/p2.png", rating: 5, reviews: 289, inStock: true, badge: "-15%" },
  { id: 214, name: "Corsair K65 PRO MINI 65% RGB", price: 129, oldPrice: 149, cat: "Electronics", brand: "Corsair", img: "/products/p2.png", rating: 5, reviews: 134, inStock: true },
  { id: 215, name: "Corsair K100 AIR Wireless Mechanical", price: 229, oldPrice: 259, cat: "Electronics", brand: "Corsair", img: "/products/p2.png", rating: 5, reviews: 97, inStock: true },
  { id: 216, name: "Corsair K55 RGB PRO XT Gaming Keyboard", price: 75, oldPrice: null, cat: "Electronics", brand: "Corsair", img: "/products/p2.png", rating: 4, reviews: 205, inStock: true },

  // Home & Lifestyle
  { id: 321, name: "Minimalist Ceramic Table Lamp", price: 48, oldPrice: 60, cat: "Home & Lifestyle", img: "/products/p8.png", rating: 5, reviews: 67, inStock: true },
  { id: 322, name: "Aroma Essential Oil Diffuser", price: 34, oldPrice: 42, cat: "Home & Lifestyle", img: "/products/p8.png", rating: 4, reviews: 93, inStock: true },
  { id: 323, name: "Cotton Waffle Throw Blanket", price: 45, oldPrice: null, cat: "Home & Lifestyle", img: "/products/p8.png", rating: 5, reviews: 54, inStock: true },
  { id: 324, name: "Airtight Glass Kitchen Storage Set", price: 39, oldPrice: 49, cat: "Home & Lifestyle", img: "/products/p8.png", rating: 4, reviews: 81, inStock: true },

  // Medicine
  { id: 331, name: "Daily Multivitamin & Mineral Tablets", price: 18, oldPrice: 24, cat: "Medicine", img: "/products/p1.png", rating: 5, reviews: 120, inStock: true },
  { id: 332, name: "Vitamin C 1000mg Immunity Support", price: 15, oldPrice: null, cat: "Medicine", img: "/products/p1.png", rating: 4, reviews: 98, inStock: true },
  { id: 333, name: "Digital Infrared Forehead Thermometer", price: 29, oldPrice: 36, cat: "Medicine", img: "/products/p1.png", rating: 5, reviews: 76, inStock: true },
  { id: 334, name: "First Aid Travel Emergency Kit", price: 22, oldPrice: null, cat: "Medicine", img: "/products/p1.png", rating: 4, reviews: 51, inStock: true },

  // Sports & Outdoor
  { id: 341, name: "Non-Slip Pro Yoga & Fitness Mat", price: 32, oldPrice: 40, cat: "Sports & Outdoor", img: "/products/p11.png", rating: 5, reviews: 110, inStock: true },
  { id: 342, name: "Insulated Stainless Steel Sports Bottle", price: 24, oldPrice: null, cat: "Sports & Outdoor", img: "/products/p11.png", rating: 4, reviews: 142, inStock: true },
  { id: 343, name: "Adjustable Resistance Bands Set", price: 27, oldPrice: 35, cat: "Sports & Outdoor", img: "/products/p11.png", rating: 5, reviews: 84, inStock: true },
  { id: 344, name: "Lightweight Camping & Trekking Backpack", price: 59, oldPrice: 72, cat: "Sports & Outdoor", img: "/products/p11.png", rating: 4, reviews: 63, inStock: true },

  // Baby's & Toys
  { id: 351, name: "Wooden Montessori Stacking Blocks", price: 28, oldPrice: 35, cat: "Baby's & Toys", img: "/products/p10.png", rating: 5, reviews: 87, inStock: true },
  { id: 352, name: "Soft Plush Teddy Bear for Kids", price: 21, oldPrice: null, cat: "Baby's & Toys", img: "/products/p10.png", rating: 5, reviews: 119, inStock: true },
  { id: 353, name: "Baby Silicone Feeding Bib & Bowl Set", price: 26, oldPrice: 32, cat: "Baby's & Toys", img: "/products/p10.png", rating: 4, reviews: 72, inStock: true },
  { id: 354, name: "Interactive STEM Building Toy Kit", price: 37, oldPrice: 45, cat: "Baby's & Toys", img: "/products/p10.png", rating: 5, reviews: 94, inStock: true },

  // Groceries & Pets
  { id: 361, name: "Organic Extra Virgin Olive Oil 1L", price: 23, oldPrice: 28, cat: "Groceries & Pets", img: "/products/p9.png", rating: 5, reviews: 154, inStock: true },
  { id: 362, name: "Premium Roasted Arabica Coffee Beans", price: 19, oldPrice: null, cat: "Groceries & Pets", img: "/products/p9.png", rating: 5, reviews: 128, inStock: true },
  { id: 363, name: "High-Protein Dry Dog & Cat Food Bag", price: 35, oldPrice: 42, cat: "Groceries & Pets", img: "/products/p9.png", rating: 4, reviews: 102, inStock: true },
  { id: 364, name: "Pet Interactive Ball & Treat Toy", price: 16, oldPrice: null, cat: "Groceries & Pets", img: "/products/p9.png", rating: 4, reviews: 66, inStock: true },

  // Health & Beauty
  { id: 371, name: "Hydrating Hyaluronic Acid Face Serum", price: 29, oldPrice: 36, cat: "Health & Beauty", img: "/products/p12.png", rating: 5, reviews: 165, inStock: true },
  { id: 372, name: "SPF 50+ Broad Spectrum Sun Cream", price: 24, oldPrice: 30, cat: "Health & Beauty", img: "/products/p12.png", rating: 5, reviews: 141, inStock: true },
  { id: 373, name: "Gentle Botanical Cleanser & Toner", price: 21, oldPrice: null, cat: "Health & Beauty", img: "/products/p12.png", rating: 4, reviews: 89, inStock: true },
  { id: 374, name: "Argan & Keratin Hair Repair Oil", price: 26, oldPrice: 33, cat: "Health & Beauty", img: "/products/p12.png", rating: 5, reviews: 112, inStock: true },
];

function normalizeCategoryName(raw) {
  if (!raw) return "Woman's Fashion";
  const clean = decodeURIComponent(raw).toLowerCase().replace(/[^a-z]/g, "");
  const matched = CATEGORY_LIST.find(
    (c) => c.toLowerCase().replace(/[^a-z]/g, "") === clean
  );
  return matched || "Woman's Fashion";
}

function ShopContent() {
  const searchParams = useSearchParams();
  const queryCat = searchParams.get("cat") || searchParams.get("category");

  const [activeCategory, setActiveCategory] = useState(() =>
    normalizeCategoryName(queryCat)
  );
  const [selectedBrand, setSelectedBrand] = useState("All");
  const [inStockOnly, setInStockOnly] = useState(false);
  const [maxPrice, setMaxPrice] = useState(300);
  const [showCount, setShowCount] = useState(16);
  const [sortBy, setSortBy] = useState("default");

  useEffect(() => {
    const incoming = searchParams.get("cat") || searchParams.get("category");
    if (incoming) {
      setActiveCategory(normalizeCategoryName(incoming));
      setSelectedBrand("All");
    }
  }, [searchParams]);

  const allProducts = useMemo(() => {
    const normalizedBase = (baseProducts || []).map((item, idx) => ({
      ...item,
      img: item.img || `/products/p${(idx % 16) + 1}.png`,
      cat: item.cat || "Electronics",
      inStock: item.inStock !== false,
    }));
    return [...categoryProducts, ...normalizedBase];
  }, []);

  const availableBrands = BRANDS_BY_CATEGORY[activeCategory] || [];

  const filtered = useMemo(() => {
    let list = allProducts.filter((p) => {
      if (p.cat !== activeCategory) return false;
      if (
        availableBrands.length > 0 &&
        selectedBrand !== "All" &&
        p.brand !== selectedBrand
      ) {
        return false;
      }
      if (inStockOnly && !p.inStock) return false;
      if (Number(p.price) > Number(maxPrice)) return false;
      return true;
    });

    if (sortBy === "price-low") {
      list = [...list].sort((a, b) => Number(a.price) - Number(b.price));
    } else if (sortBy === "price-high") {
      list = [...list].sort((a, b) => Number(b.price) - Number(a.price));
    }

    return list;
  }, [
    allProducts,
    activeCategory,
    availableBrands.length,
    selectedBrand,
    inStockOnly,
    maxPrice,
    sortBy,
  ]);

  const visibleProducts = filtered.slice(0, showCount);

  return (
    <div className="wrap py-10">
      <div className="flex flex-wrap items-center justify-between gap-4 mb-8 text-sm text-black/70">
        <div className="flex items-center gap-2">
          <Link href="/" className="hover:text-black">Home</Link>
          <span>/</span>
          <span className="text-black font-medium">{activeCategory}</span>
          {selectedBrand !== "All" && (
            <>
              <span>/</span>
              <span className="text-black font-medium">{selectedBrand}</span>
            </>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-[270px_1fr] gap-8 items-start">
        <aside className="space-y-6">
          <div className="border border-black/15 rounded-lg p-5 bg-white">
            <h2 className="font-semibold text-base mb-4">Categories</h2>
            <div className="flex flex-col gap-1.5">
              {CATEGORY_LIST.map((catName) => {
                const isSelected = activeCategory === catName;
                return (
                  <button
                    key={catName}
                    type="button"
                    onClick={() => {
                      setActiveCategory(catName);
                      setSelectedBrand("All");
                    }}
                    className={`w-full text-left px-3.5 py-2.5 rounded border text-sm font-medium transition flex items-center justify-between ${
                      isSelected
                        ? "bg-[#DB4444] text-white border-[#DB4444]"
                        : "bg-white text-black border-black/15 hover:border-[#DB4444] hover:text-[#DB4444]"
                    }`}
                  >
                    <span>{catName}</span>
                    <span className="text-xs opacity-80">→</span>
                  </button>
                );
              })}
            </div>
          </div>

          {availableBrands.length > 0 && (
            <div className="border border-black/15 rounded-lg p-5 bg-white">
              <h2 className="font-semibold text-base mb-4">{activeCategory} Brands</h2>
              <div className="flex flex-col gap-2">
                {availableBrands.map((brand) => {
                  const active = selectedBrand === brand;
                  return (
                    <button
                      key={brand}
                      type="button"
                      onClick={() => setSelectedBrand(brand)}
                      className={`w-full text-left px-3.5 py-2.5 rounded border text-sm font-medium transition flex items-center justify-between ${
                        active
                          ? "bg-[#DB4444] text-white border-[#DB4444]"
                          : "bg-white text-black border-black/15 hover:border-[#DB4444] hover:text-[#DB4444]"
                      }`}
                    >
                      <span>{brand}</span>
                      <span className="text-xs opacity-80">→</span>
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          <div className="border border-black/15 rounded-lg p-5 bg-white">
            <h2 className="font-semibold text-base mb-4">Price Range</h2>
            <input
              type="range"
              min={10}
              max={300}
              value={maxPrice}
              onChange={(e) => setMaxPrice(Number(e.target.value))}
              className="w-full accent-[#DB4444] cursor-pointer"
            />
            <div className="grid grid-cols-2 gap-3 mt-4 text-sm">
              <div className="border border-black/20 rounded px-3 py-2 text-center font-medium">$0</div>
              <div className="border border-black/20 rounded px-3 py-2 text-center font-medium">${maxPrice}</div>
            </div>
          </div>

          <div className="border border-black/15 rounded-lg p-5 bg-white">
            <h2 className="font-semibold text-base mb-4">Availability</h2>
            <label className="flex items-center gap-3 text-sm cursor-pointer">
              <input
                type="checkbox"
                checked={inStockOnly}
                onChange={(e) => setInStockOnly(e.target.checked)}
                className="w-4 h-4 accent-[#DB4444]"
              />
              <span>In Stock Only</span>
            </label>
          </div>
        </aside>

        <main>
          <div className="border border-black/15 rounded-lg px-5 py-4 mb-6 bg-white flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <h1 className="text-xl font-semibold">
                {selectedBrand === "All" ? activeCategory : `${activeCategory} - ${selectedBrand}`}
              </h1>
              <span className="text-xs px-2.5 py-1 rounded bg-black/5 text-black/70">
                {filtered.length} items
              </span>
            </div>

            <div className="flex flex-wrap items-center gap-4 text-sm">
              <label className="flex items-center gap-2">
                <span className="text-black/70">Show:</span>
                <select
                  value={showCount}
                  onChange={(e) => setShowCount(Number(e.target.value))}
                  className="border border-black/25 rounded px-3 py-1.5 bg-white outline-none"
                >
                  <option value={8}>8</option>
                  <option value={16}>16</option>
                  <option value={20}>20</option>
                  <option value={32}>32</option>
                </select>
              </label>

              <label className="flex items-center gap-2">
                <span className="text-black/70">Sort By:</span>
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="border border-black/25 rounded px-3 py-1.5 bg-white outline-none"
                >
                  <option value="default">Default</option>
                  <option value="price-low">Price: Low to High</option>
                  <option value="price-high">Price: High to Low</option>
                </select>
              </label>
            </div>
          </div>

          {visibleProducts.length === 0 ? (
            <div className="border border-black/15 rounded-lg p-12 text-center bg-white">
              <p className="text-base font-medium mb-3">
                No matching products found for {activeCategory}.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSelectedBrand("All");
                  setInStockOnly(false);
                  setMaxPrice(300);
                }}
                className="btn-red px-6 py-2.5 rounded text-sm"
              >
                Reset Filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-6">
              {visibleProducts.map((p) => (
                <ProductCard key={p.id} p={p} />
              ))}
            </div>
          )}
        </main>
      </div>
    </div>
  );
}

export default function ShopPage() {
  return (
    <Suspense fallback={<div className="wrap py-10 text-sm">Loading...</div>}>
      <ShopContent />
    </Suspense>
  );
}