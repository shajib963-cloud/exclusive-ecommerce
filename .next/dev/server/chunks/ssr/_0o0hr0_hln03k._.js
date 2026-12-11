(()=>{"use strict";module.exports=["[project]/app/shop/page.js [app-ssr] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "default",
    ()=>ShopPage
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/client/app-dir/link.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/navigation.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$data$2f$products$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/data/products.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ProductCard$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/ProductCard.js [app-ssr] (ecmascript)");
"use client";
;
;
;
;
;
;
const CATEGORY_LIST = [
    "Woman's Fashion",
    "Men's Fashion",
    "Electronics",
    "Home & Lifestyle",
    "Medicine",
    "Sports & Outdoor",
    "Baby's & Toys",
    "Groceries & Pets",
    "Health & Beauty"
];
const BRANDS_BY_CATEGORY = {
    Electronics: [
        "All",
        "Apple",
        "Asus",
        "A4Tech",
        "Corsair"
    ],
    "Woman's Fashion": [
        "All",
        "Zara",
        "Mango",
        "H&M",
        "Vero Moda"
    ],
    "Men's Fashion": [
        "All",
        "Levi's",
        "Nike",
        "Jack & Jones",
        "Adidas"
    ]
};
const categoryProducts = [
    // Woman's Fashion
    {
        id: 301,
        name: "Floral Pleated Midi Western Dress",
        price: 54,
        oldPrice: 68,
        cat: "Woman's Fashion",
        brand: "Zara",
        img: "/products/p6.png",
        rating: 5,
        reviews: 88,
        inStock: true,
        badge: "-20%"
    },
    {
        id: 302,
        name: "Belted Satin Wrap Evening Dress",
        price: 65,
        oldPrice: 80,
        cat: "Woman's Fashion",
        brand: "Mango",
        img: "/products/p6.png",
        rating: 5,
        reviews: 64,
        inStock: true
    },
    {
        id: 303,
        name: "Ruffle Sleeve A-Line Western Maxi",
        price: 59,
        oldPrice: null,
        cat: "Woman's Fashion",
        brand: "H&M",
        img: "/products/p6.png",
        rating: 4,
        reviews: 52,
        inStock: true
    },
    {
        id: 304,
        name: "Off-Shoulder Ribbed Knit Bodycon Dress",
        price: 42,
        oldPrice: 52,
        cat: "Woman's Fashion",
        brand: "Vero Moda",
        img: "/products/p6.png",
        rating: 4,
        reviews: 47,
        inStock: true
    },
    {
        id: 305,
        name: "Denim Shirt Western Dress with Belt",
        price: 49,
        oldPrice: 60,
        cat: "Woman's Fashion",
        brand: "Zara",
        img: "/products/p6.png",
        rating: 5,
        reviews: 73,
        inStock: true
    },
    {
        id: 306,
        name: "Chiffon Polka Dot Fit & Flare Dress",
        price: 46,
        oldPrice: null,
        cat: "Woman's Fashion",
        brand: "Mango",
        img: "/products/p6.png",
        rating: 4,
        reviews: 39,
        inStock: true
    },
    {
        id: 307,
        name: "Square Neck Linen Summer Western Dress",
        price: 38,
        oldPrice: 48,
        cat: "Woman's Fashion",
        brand: "H&M",
        img: "/products/p6.png",
        rating: 5,
        reviews: 91,
        inStock: true
    },
    {
        id: 308,
        name: "Layered Tiered Boho Western Dress",
        price: 58,
        oldPrice: 70,
        cat: "Woman's Fashion",
        brand: "Vero Moda",
        img: "/products/p6.png",
        rating: 4,
        reviews: 44,
        inStock: false
    },
    // Men's Fashion
    {
        id: 311,
        name: "Slim Fit Casual Oxford Shirt",
        price: 44,
        oldPrice: 55,
        cat: "Men's Fashion",
        brand: "Levi's",
        img: "/products/p7.png",
        rating: 5,
        reviews: 105,
        inStock: true,
        badge: "-20%"
    },
    {
        id: 312,
        name: "Men's Classic Crewneck Cotton Tee",
        price: 25,
        oldPrice: 32,
        cat: "Men's Fashion",
        brand: "Nike",
        img: "/products/p7.png",
        rating: 4,
        reviews: 132,
        inStock: true
    },
    {
        id: 313,
        name: "Stretch Chino Formal & Casual Trousers",
        price: 52,
        oldPrice: null,
        cat: "Men's Fashion",
        brand: "Jack & Jones",
        img: "/products/p7.png",
        rating: 5,
        reviews: 78,
        inStock: true
    },
    {
        id: 314,
        name: "Lightweight Zip-Up Bomber Jacket",
        price: 79,
        oldPrice: 95,
        cat: "Men's Fashion",
        brand: "Adidas",
        img: "/products/p7.png",
        rating: 5,
        reviews: 89,
        inStock: true
    },
    {
        id: 315,
        name: "Men's Regular Tapered Denim Jeans",
        price: 64,
        oldPrice: 75,
        cat: "Men's Fashion",
        brand: "Levi's",
        img: "/products/p7.png",
        rating: 4,
        reviews: 118,
        inStock: true
    },
    {
        id: 316,
        name: "Athletic Dri-Fit Polo T-Shirt",
        price: 36,
        oldPrice: null,
        cat: "Men's Fashion",
        brand: "Nike",
        img: "/products/p7.png",
        rating: 4,
        reviews: 61,
        inStock: true
    },
    {
        id: 317,
        name: "Brushed Fleece Pullover Hoodie",
        price: 56,
        oldPrice: 68,
        cat: "Men's Fashion",
        brand: "Jack & Jones",
        img: "/products/p7.png",
        rating: 5,
        reviews: 95,
        inStock: true
    },
    {
        id: 318,
        name: "Smart Linen Blend Resort Shirt",
        price: 47,
        oldPrice: null,
        cat: "Men's Fashion",
        brand: "Adidas",
        img: "/products/p7.png",
        rating: 4,
        reviews: 43,
        inStock: false
    },
    // Electronics
    {
        id: 201,
        name: "Apple Magic Keyboard - US English",
        price: 149,
        oldPrice: 179,
        cat: "Electronics",
        brand: "Apple",
        img: "/products/p2.png",
        rating: 5,
        reviews: 94,
        inStock: true,
        badge: "Save $30"
    },
    {
        id: 202,
        name: "Apple Magic Keyboard with Touch ID",
        price: 199,
        oldPrice: 229,
        cat: "Electronics",
        brand: "Apple",
        img: "/products/p2.png",
        rating: 5,
        reviews: 112,
        inStock: true,
        badge: "New"
    },
    {
        id: 203,
        name: "Apple Magic Wireless Keyboard Pro",
        price: 169,
        oldPrice: null,
        cat: "Electronics",
        brand: "Apple",
        img: "/products/p2.png",
        rating: 4,
        reviews: 68,
        inStock: false
    },
    {
        id: 204,
        name: "Apple Magic Keyboard with Numeric Keypad",
        price: 189,
        oldPrice: 210,
        cat: "Electronics",
        brand: "Apple",
        img: "/products/p2.png",
        rating: 5,
        reviews: 81,
        inStock: true
    },
    {
        id: 205,
        name: "ASUS ROG Strix Scope II 96 Wireless",
        price: 179,
        oldPrice: 199,
        cat: "Electronics",
        brand: "Asus",
        img: "/products/p2.png",
        rating: 5,
        reviews: 145,
        inStock: true,
        badge: "-10%"
    },
    {
        id: 206,
        name: "ASUS TUF Gaming K1 RGB Keyboard",
        price: 79,
        oldPrice: 95,
        cat: "Electronics",
        brand: "Asus",
        img: "/products/p2.png",
        rating: 4,
        reviews: 210,
        inStock: true
    },
    {
        id: 207,
        name: "ASUS ROG Azoth 75% Custom Mechanical",
        price: 249,
        oldPrice: 279,
        cat: "Electronics",
        brand: "Asus",
        img: "/products/p2.png",
        rating: 5,
        reviews: 173,
        inStock: true
    },
    {
        id: 208,
        name: "ASUS ROG Falchion RX Low Profile",
        price: 159,
        oldPrice: null,
        cat: "Electronics",
        brand: "Asus",
        img: "/products/p2.png",
        rating: 4,
        reviews: 59,
        inStock: true
    },
    {
        id: 209,
        name: "A4Tech Bloody B820R Optical Mechanical",
        price: 69,
        oldPrice: 85,
        cat: "Electronics",
        brand: "A4Tech",
        img: "/products/p2.png",
        rating: 4,
        reviews: 320,
        inStock: true,
        badge: "Hot"
    },
    {
        id: 210,
        name: "A4Tech Bloody S510R RGB Gaming Keyboard",
        price: 55,
        oldPrice: null,
        cat: "Electronics",
        brand: "A4Tech",
        img: "/products/p2.png",
        rating: 4,
        reviews: 190,
        inStock: true
    },
    {
        id: 211,
        name: "A4Tech FB35C Wireless Multi-Device",
        price: 39,
        oldPrice: 49,
        cat: "Electronics",
        brand: "A4Tech",
        img: "/products/p2.png",
        rating: 5,
        reviews: 244,
        inStock: true
    },
    {
        id: 212,
        name: "A4Tech KV-300H Slim USB Keyboard",
        price: 29,
        oldPrice: null,
        cat: "Electronics",
        brand: "A4Tech",
        img: "/products/p2.png",
        rating: 4,
        reviews: 156,
        inStock: false
    },
    {
        id: 213,
        name: "Corsair K70 RGB PRO Mechanical Gaming",
        price: 169,
        oldPrice: 199,
        cat: "Electronics",
        brand: "Corsair",
        img: "/products/p2.png",
        rating: 5,
        reviews: 289,
        inStock: true,
        badge: "-15%"
    },
    {
        id: 214,
        name: "Corsair K65 PRO MINI 65% RGB",
        price: 129,
        oldPrice: 149,
        cat: "Electronics",
        brand: "Corsair",
        img: "/products/p2.png",
        rating: 5,
        reviews: 134,
        inStock: true
    },
    {
        id: 215,
        name: "Corsair K100 AIR Wireless Mechanical",
        price: 229,
        oldPrice: 259,
        cat: "Electronics",
        brand: "Corsair",
        img: "/products/p2.png",
        rating: 5,
        reviews: 97,
        inStock: true
    },
    {
        id: 216,
        name: "Corsair K55 RGB PRO XT Gaming Keyboard",
        price: 75,
        oldPrice: null,
        cat: "Electronics",
        brand: "Corsair",
        img: "/products/p2.png",
        rating: 4,
        reviews: 205,
        inStock: true
    },
    // Home & Lifestyle
    {
        id: 321,
        name: "Minimalist Ceramic Table Lamp",
        price: 48,
        oldPrice: 60,
        cat: "Home & Lifestyle",
        img: "/products/p8.png",
        rating: 5,
        reviews: 67,
        inStock: true
    },
    {
        id: 322,
        name: "Aroma Essential Oil Diffuser",
        price: 34,
        oldPrice: 42,
        cat: "Home & Lifestyle",
        img: "/products/p8.png",
        rating: 4,
        reviews: 93,
        inStock: true
    },
    {
        id: 323,
        name: "Cotton Waffle Throw Blanket",
        price: 45,
        oldPrice: null,
        cat: "Home & Lifestyle",
        img: "/products/p8.png",
        rating: 5,
        reviews: 54,
        inStock: true
    },
    {
        id: 324,
        name: "Airtight Glass Kitchen Storage Set",
        price: 39,
        oldPrice: 49,
        cat: "Home & Lifestyle",
        img: "/products/p8.png",
        rating: 4,
        reviews: 81,
        inStock: true
    },
    // Medicine
    {
        id: 331,
        name: "Daily Multivitamin & Mineral Tablets",
        price: 18,
        oldPrice: 24,
        cat: "Medicine",
        img: "/products/p1.png",
        rating: 5,
        reviews: 120,
        inStock: true
    },
    {
        id: 332,
        name: "Vitamin C 1000mg Immunity Support",
        price: 15,
        oldPrice: null,
        cat: "Medicine",
        img: "/products/p1.png",
        rating: 4,
        reviews: 98,
        inStock: true
    },
    {
        id: 333,
        name: "Digital Infrared Forehead Thermometer",
        price: 29,
        oldPrice: 36,
        cat: "Medicine",
        img: "/products/p1.png",
        rating: 5,
        reviews: 76,
        inStock: true
    },
    {
        id: 334,
        name: "First Aid Travel Emergency Kit",
        price: 22,
        oldPrice: null,
        cat: "Medicine",
        img: "/products/p1.png",
        rating: 4,
        reviews: 51,
        inStock: true
    },
    // Sports & Outdoor
    {
        id: 341,
        name: "Non-Slip Pro Yoga & Fitness Mat",
        price: 32,
        oldPrice: 40,
        cat: "Sports & Outdoor",
        img: "/products/p11.png",
        rating: 5,
        reviews: 110,
        inStock: true
    },
    {
        id: 342,
        name: "Insulated Stainless Steel Sports Bottle",
        price: 24,
        oldPrice: null,
        cat: "Sports & Outdoor",
        img: "/products/p11.png",
        rating: 4,
        reviews: 142,
        inStock: true
    },
    {
        id: 343,
        name: "Adjustable Resistance Bands Set",
        price: 27,
        oldPrice: 35,
        cat: "Sports & Outdoor",
        img: "/products/p11.png",
        rating: 5,
        reviews: 84,
        inStock: true
    },
    {
        id: 344,
        name: "Lightweight Camping & Trekking Backpack",
        price: 59,
        oldPrice: 72,
        cat: "Sports & Outdoor",
        img: "/products/p11.png",
        rating: 4,
        reviews: 63,
        inStock: true
    },
    // Baby's & Toys
    {
        id: 351,
        name: "Wooden Montessori Stacking Blocks",
        price: 28,
        oldPrice: 35,
        cat: "Baby's & Toys",
        img: "/products/p10.png",
        rating: 5,
        reviews: 87,
        inStock: true
    },
    {
        id: 352,
        name: "Soft Plush Teddy Bear for Kids",
        price: 21,
        oldPrice: null,
        cat: "Baby's & Toys",
        img: "/products/p10.png",
        rating: 5,
        reviews: 119,
        inStock: true
    },
    {
        id: 353,
        name: "Baby Silicone Feeding Bib & Bowl Set",
        price: 26,
        oldPrice: 32,
        cat: "Baby's & Toys",
        img: "/products/p10.png",
        rating: 4,
        reviews: 72,
        inStock: true
    },
    {
        id: 354,
        name: "Interactive STEM Building Toy Kit",
        price: 37,
        oldPrice: 45,
        cat: "Baby's & Toys",
        img: "/products/p10.png",
        rating: 5,
        reviews: 94,
        inStock: true
    },
    // Groceries & Pets
    {
        id: 361,
        name: "Organic Extra Virgin Olive Oil 1L",
        price: 23,
        oldPrice: 28,
        cat: "Groceries & Pets",
        img: "/products/p9.png",
        rating: 5,
        reviews: 154,
        inStock: true
    },
    {
        id: 362,
        name: "Premium Roasted Arabica Coffee Beans",
        price: 19,
        oldPrice: null,
        cat: "Groceries & Pets",
        img: "/products/p9.png",
        rating: 5,
        reviews: 128,
        inStock: true
    },
    {
        id: 363,
        name: "High-Protein Dry Dog & Cat Food Bag",
        price: 35,
        oldPrice: 42,
        cat: "Groceries & Pets",
        img: "/products/p9.png",
        rating: 4,
        reviews: 102,
        inStock: true
    },
    {
        id: 364,
        name: "Pet Interactive Ball & Treat Toy",
        price: 16,
        oldPrice: null,
        cat: "Groceries & Pets",
        img: "/products/p9.png",
        rating: 4,
        reviews: 66,
        inStock: true
    },
    // Health & Beauty
    {
        id: 371,
        name: "Hydrating Hyaluronic Acid Face Serum",
        price: 29,
        oldPrice: 36,
        cat: "Health & Beauty",
        img: "/products/p12.png",
        rating: 5,
        reviews: 165,
        inStock: true
    },
    {
        id: 372,
        name: "SPF 50+ Broad Spectrum Sun Cream",
        price: 24,
        oldPrice: 30,
        cat: "Health & Beauty",
        img: "/products/p12.png",
        rating: 5,
        reviews: 141,
        inStock: true
    },
    {
        id: 373,
        name: "Gentle Botanical Cleanser & Toner",
        price: 21,
        oldPrice: null,
        cat: "Health & Beauty",
        img: "/products/p12.png",
        rating: 4,
        reviews: 89,
        inStock: true
    },
    {
        id: 374,
        name: "Argan & Keratin Hair Repair Oil",
        price: 26,
        oldPrice: 33,
        cat: "Health & Beauty",
        img: "/products/p12.png",
        rating: 5,
        reviews: 112,
        inStock: true
    }
];
function normalizeCategoryName(raw) {
    if (!raw) return "Woman's Fashion";
    const clean = decodeURIComponent(raw).toLowerCase().replace(/[^a-z]/g, "");
    const matched = CATEGORY_LIST.find((c)=>c.toLowerCase().replace(/[^a-z]/g, "") === clean);
    return matched || "Woman's Fashion";
}
function ShopContent() {
    const searchParams = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useSearchParams"])();
    const queryCat = searchParams.get("cat") || searchParams.get("category");
    const [activeCategory, setActiveCategory] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(()=>normalizeCategoryName(queryCat));
    const [selectedBrand, setSelectedBrand] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])("All");
    const [inStockOnly, setInStockOnly] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(false);
    const [maxPrice, setMaxPrice] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(300);
    const [showCount, setShowCount] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(16);
    const [sortBy, setSortBy] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])("default");
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
        const incoming = searchParams.get("cat") || searchParams.get("category");
        if (incoming) {
            setActiveCategory(normalizeCategoryName(incoming));
            setSelectedBrand("All");
        }
    }, [
        searchParams
    ]);
    const allProducts = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useMemo"])(()=>{
        const normalizedBase = (__TURBOPACK__imported__module__$5b$project$5d2f$data$2f$products$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["products"] || []).map((item, idx)=>({
                ...item,
                img: item.img || `/products/p${idx % 16 + 1}.png`,
                cat: item.cat || "Electronics",
                inStock: item.inStock !== false
            }));
        return [
            ...categoryProducts,
            ...normalizedBase
        ];
    }, []);
    const availableBrands = BRANDS_BY_CATEGORY[activeCategory] || [];
    const filtered = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useMemo"])(()=>{
        let list = allProducts.filter((p)=>{
            if (p.cat !== activeCategory) return false;
            if (availableBrands.length > 0 && selectedBrand !== "All" && p.brand !== selectedBrand) {
                return false;
            }
            if (inStockOnly && !p.inStock) return false;
            if (Number(p.price) > Number(maxPrice)) return false;
            return true;
        });
        if (sortBy === "price-low") {
            list = [
                ...list
            ].sort((a, b)=>Number(a.price) - Number(b.price));
        } else if (sortBy === "price-high") {
            list = [
                ...list
            ].sort((a, b)=>Number(b.price) - Number(a.price));
        }
        return list;
    }, [
        allProducts,
        activeCategory,
        availableBrands.length,
        selectedBrand,
        inStockOnly,
        maxPrice,
        sortBy
    ]);
    const visibleProducts = filtered.slice(0, showCount);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "wrap py-10",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "flex flex-wrap items-center justify-between gap-4 mb-8 text-sm text-black/70",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "flex items-center gap-2",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                            href: "/",
                            className: "hover:text-black",
                            children: "Home"
                        }, void 0, false, {
                            fileName: "[project]/app/shop/page.js",
                            lineNumber: 182,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                            children: "/"
                        }, void 0, false, {
                            fileName: "[project]/app/shop/page.js",
                            lineNumber: 183,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                            className: "text-black font-medium",
                            children: activeCategory
                        }, void 0, false, {
                            fileName: "[project]/app/shop/page.js",
                            lineNumber: 184,
                            columnNumber: 11
                        }, this),
                        selectedBrand !== "All" && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Fragment"], {
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                    children: "/"
                                }, void 0, false, {
                                    fileName: "[project]/app/shop/page.js",
                                    lineNumber: 187,
                                    columnNumber: 15
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                    className: "text-black font-medium",
                                    children: selectedBrand
                                }, void 0, false, {
                                    fileName: "[project]/app/shop/page.js",
                                    lineNumber: 188,
                                    columnNumber: 15
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/app/shop/page.js",
                            lineNumber: 186,
                            columnNumber: 13
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/app/shop/page.js",
                    lineNumber: 181,
                    columnNumber: 9
                }, this)
            }, void 0, false, {
                fileName: "[project]/app/shop/page.js",
                lineNumber: 180,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "grid grid-cols-1 lg:grid-cols-[270px_1fr] gap-8 items-start",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("aside", {
                        className: "space-y-6",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "border border-black/15 rounded-lg p-5 bg-white",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                                        className: "font-semibold text-base mb-4",
                                        children: "Categories"
                                    }, void 0, false, {
                                        fileName: "[project]/app/shop/page.js",
                                        lineNumber: 197,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "flex flex-col gap-1.5",
                                        children: CATEGORY_LIST.map((catName)=>{
                                            const isSelected = activeCategory === catName;
                                            return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                type: "button",
                                                onClick: ()=>{
                                                    setActiveCategory(catName);
                                                    setSelectedBrand("All");
                                                },
                                                className: `w-full text-left px-3.5 py-2.5 rounded border text-sm font-medium transition flex items-center justify-between ${isSelected ? "bg-[#DB4444] text-white border-[#DB4444]" : "bg-white text-black border-black/15 hover:border-[#DB4444] hover:text-[#DB4444]"}`,
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                        children: catName
                                                    }, void 0, false, {
                                                        fileName: "[project]/app/shop/page.js",
                                                        lineNumber: 215,
                                                        columnNumber: 21
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                        className: "text-xs opacity-80",
                                                        children: "→"
                                                    }, void 0, false, {
                                                        fileName: "[project]/app/shop/page.js",
                                                        lineNumber: 216,
                                                        columnNumber: 21
                                                    }, this)
                                                ]
                                            }, catName, true, {
                                                fileName: "[project]/app/shop/page.js",
                                                lineNumber: 202,
                                                columnNumber: 19
                                            }, this);
                                        })
                                    }, void 0, false, {
                                        fileName: "[project]/app/shop/page.js",
                                        lineNumber: 198,
                                        columnNumber: 13
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/app/shop/page.js",
                                lineNumber: 196,
                                columnNumber: 11
                            }, this),
                            availableBrands.length > 0 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "border border-black/15 rounded-lg p-5 bg-white",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                                        className: "font-semibold text-base mb-4",
                                        children: [
                                            activeCategory,
                                            " Brands"
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/app/shop/page.js",
                                        lineNumber: 225,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "flex flex-col gap-2",
                                        children: availableBrands.map((brand)=>{
                                            const active = selectedBrand === brand;
                                            return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                type: "button",
                                                onClick: ()=>setSelectedBrand(brand),
                                                className: `w-full text-left px-3.5 py-2.5 rounded border text-sm font-medium transition flex items-center justify-between ${active ? "bg-[#DB4444] text-white border-[#DB4444]" : "bg-white text-black border-black/15 hover:border-[#DB4444] hover:text-[#DB4444]"}`,
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                        children: brand
                                                    }, void 0, false, {
                                                        fileName: "[project]/app/shop/page.js",
                                                        lineNumber: 240,
                                                        columnNumber: 23
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                        className: "text-xs opacity-80",
                                                        children: "→"
                                                    }, void 0, false, {
                                                        fileName: "[project]/app/shop/page.js",
                                                        lineNumber: 241,
                                                        columnNumber: 23
                                                    }, this)
                                                ]
                                            }, brand, true, {
                                                fileName: "[project]/app/shop/page.js",
                                                lineNumber: 230,
                                                columnNumber: 21
                                            }, this);
                                        })
                                    }, void 0, false, {
                                        fileName: "[project]/app/shop/page.js",
                                        lineNumber: 226,
                                        columnNumber: 15
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/app/shop/page.js",
                                lineNumber: 224,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "border border-black/15 rounded-lg p-5 bg-white",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                                        className: "font-semibold text-base mb-4",
                                        children: "Price Range"
                                    }, void 0, false, {
                                        fileName: "[project]/app/shop/page.js",
                                        lineNumber: 250,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                        type: "range",
                                        min: 10,
                                        max: 300,
                                        value: maxPrice,
                                        onChange: (e)=>setMaxPrice(Number(e.target.value)),
                                        className: "w-full accent-[#DB4444] cursor-pointer"
                                    }, void 0, false, {
                                        fileName: "[project]/app/shop/page.js",
                                        lineNumber: 251,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "grid grid-cols-2 gap-3 mt-4 text-sm",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "border border-black/20 rounded px-3 py-2 text-center font-medium",
                                                children: "$0"
                                            }, void 0, false, {
                                                fileName: "[project]/app/shop/page.js",
                                                lineNumber: 260,
                                                columnNumber: 15
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "border border-black/20 rounded px-3 py-2 text-center font-medium",
                                                children: [
                                                    "$",
                                                    maxPrice
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/app/shop/page.js",
                                                lineNumber: 261,
                                                columnNumber: 15
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/app/shop/page.js",
                                        lineNumber: 259,
                                        columnNumber: 13
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/app/shop/page.js",
                                lineNumber: 249,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "border border-black/15 rounded-lg p-5 bg-white",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                                        className: "font-semibold text-base mb-4",
                                        children: "Availability"
                                    }, void 0, false, {
                                        fileName: "[project]/app/shop/page.js",
                                        lineNumber: 266,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                        className: "flex items-center gap-3 text-sm cursor-pointer",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                                type: "checkbox",
                                                checked: inStockOnly,
                                                onChange: (e)=>setInStockOnly(e.target.checked),
                                                className: "w-4 h-4 accent-[#DB4444]"
                                            }, void 0, false, {
                                                fileName: "[project]/app/shop/page.js",
                                                lineNumber: 268,
                                                columnNumber: 15
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                children: "In Stock Only"
                                            }, void 0, false, {
                                                fileName: "[project]/app/shop/page.js",
                                                lineNumber: 274,
                                                columnNumber: 15
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/app/shop/page.js",
                                        lineNumber: 267,
                                        columnNumber: 13
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/app/shop/page.js",
                                lineNumber: 265,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/app/shop/page.js",
                        lineNumber: 195,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("main", {
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "border border-black/15 rounded-lg px-5 py-4 mb-6 bg-white flex flex-wrap items-center justify-between gap-4",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "flex items-center gap-3",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h1", {
                                                className: "text-xl font-semibold",
                                                children: selectedBrand === "All" ? activeCategory : `${activeCategory} - ${selectedBrand}`
                                            }, void 0, false, {
                                                fileName: "[project]/app/shop/page.js",
                                                lineNumber: 282,
                                                columnNumber: 15
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                className: "text-xs px-2.5 py-1 rounded bg-black/5 text-black/70",
                                                children: [
                                                    filtered.length,
                                                    " items"
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/app/shop/page.js",
                                                lineNumber: 285,
                                                columnNumber: 15
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/app/shop/page.js",
                                        lineNumber: 281,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "flex flex-wrap items-center gap-4 text-sm",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                                className: "flex items-center gap-2",
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                        className: "text-black/70",
                                                        children: "Show:"
                                                    }, void 0, false, {
                                                        fileName: "[project]/app/shop/page.js",
                                                        lineNumber: 292,
                                                        columnNumber: 17
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("select", {
                                                        value: showCount,
                                                        onChange: (e)=>setShowCount(Number(e.target.value)),
                                                        className: "border border-black/25 rounded px-3 py-1.5 bg-white outline-none",
                                                        children: [
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                                                                value: 8,
                                                                children: "8"
                                                            }, void 0, false, {
                                                                fileName: "[project]/app/shop/page.js",
                                                                lineNumber: 298,
                                                                columnNumber: 19
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                                                                value: 16,
                                                                children: "16"
                                                            }, void 0, false, {
                                                                fileName: "[project]/app/shop/page.js",
                                                                lineNumber: 299,
                                                                columnNumber: 19
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                                                                value: 20,
                                                                children: "20"
                                                            }, void 0, false, {
                                                                fileName: "[project]/app/shop/page.js",
                                                                lineNumber: 300,
                                                                columnNumber: 19
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                                                                value: 32,
                                                                children: "32"
                                                            }, void 0, false, {
                                                                fileName: "[project]/app/shop/page.js",
                                                                lineNumber: 301,
                                                                columnNumber: 19
                                                            }, this)
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/app/shop/page.js",
                                                        lineNumber: 293,
                                                        columnNumber: 17
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/app/shop/page.js",
                                                lineNumber: 291,
                                                columnNumber: 15
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                                className: "flex items-center gap-2",
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                        className: "text-black/70",
                                                        children: "Sort By:"
                                                    }, void 0, false, {
                                                        fileName: "[project]/app/shop/page.js",
                                                        lineNumber: 306,
                                                        columnNumber: 17
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("select", {
                                                        value: sortBy,
                                                        onChange: (e)=>setSortBy(e.target.value),
                                                        className: "border border-black/25 rounded px-3 py-1.5 bg-white outline-none",
                                                        children: [
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                                                                value: "default",
                                                                children: "Default"
                                                            }, void 0, false, {
                                                                fileName: "[project]/app/shop/page.js",
                                                                lineNumber: 312,
                                                                columnNumber: 19
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                                                                value: "price-low",
                                                                children: "Price: Low to High"
                                                            }, void 0, false, {
                                                                fileName: "[project]/app/shop/page.js",
                                                                lineNumber: 313,
                                                                columnNumber: 19
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                                                                value: "price-high",
                                                                children: "Price: High to Low"
                                                            }, void 0, false, {
                                                                fileName: "[project]/app/shop/page.js",
                                                                lineNumber: 314,
                                                                columnNumber: 19
                                                            }, this)
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/app/shop/page.js",
                                                        lineNumber: 307,
                                                        columnNumber: 17
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/app/shop/page.js",
                                                lineNumber: 305,
                                                columnNumber: 15
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/app/shop/page.js",
                                        lineNumber: 290,
                                        columnNumber: 13
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/app/shop/page.js",
                                lineNumber: 280,
                                columnNumber: 11
                            }, this),
                            visibleProducts.length === 0 ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "border border-black/15 rounded-lg p-12 text-center bg-white",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                        className: "text-base font-medium mb-3",
                                        children: [
                                            "No matching products found for ",
                                            activeCategory,
                                            "."
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/app/shop/page.js",
                                        lineNumber: 322,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                        type: "button",
                                        onClick: ()=>{
                                            setSelectedBrand("All");
                                            setInStockOnly(false);
                                            setMaxPrice(300);
                                        },
                                        className: "btn-red px-6 py-2.5 rounded text-sm",
                                        children: "Reset Filters"
                                    }, void 0, false, {
                                        fileName: "[project]/app/shop/page.js",
                                        lineNumber: 325,
                                        columnNumber: 15
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/app/shop/page.js",
                                lineNumber: 321,
                                columnNumber: 13
                            }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-6",
                                children: visibleProducts.map((p)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ProductCard$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                                        p: p
                                    }, p.id, false, {
                                        fileName: "[project]/app/shop/page.js",
                                        lineNumber: 340,
                                        columnNumber: 17
                                    }, this))
                            }, void 0, false, {
                                fileName: "[project]/app/shop/page.js",
                                lineNumber: 338,
                                columnNumber: 13
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/app/shop/page.js",
                        lineNumber: 279,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/app/shop/page.js",
                lineNumber: 194,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/app/shop/page.js",
        lineNumber: 179,
        columnNumber: 5
    }, this);
}
function ShopPage() {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Suspense"], {
        fallback: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "wrap py-10 text-sm",
            children: "Loading..."
        }, void 0, false, {
            fileName: "[project]/app/shop/page.js",
            lineNumber: 352,
            columnNumber: 25
        }, this),
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(ShopContent, {}, void 0, false, {
            fileName: "[project]/app/shop/page.js",
            lineNumber: 353,
            columnNumber: 7
        }, this)
    }, void 0, false, {
        fileName: "[project]/app/shop/page.js",
        lineNumber: 352,
        columnNumber: 5
    }, this);
}
}),"[project]/components/ProductCard.js [app-ssr] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "default",
    ()=>ProductCard
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/client/app-dir/link.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$cart$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/cart.js [app-ssr] (ecmascript)");
"use client";
;
;
;
;
function ProductCard({ p, colors = false }) {
    const [liked, setLiked] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(false);
    const [selectedColor, setSelectedColor] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(0);
    const [added, setAdded] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(false);
    if (!p) return null;
    const productHref = `/product/${p.id}`;
    const imgSrc = p.img || "/products/p1.png";
    const rating = Number(p.rating) || 5;
    const reviews = p.reviews ?? 65;
    const discountLabel = p.badge || (p.oldPrice && Number(p.oldPrice) > Number(p.price) ? `-${Math.round((Number(p.oldPrice) - Number(p.price)) / Number(p.oldPrice) * 100)}%` : null);
    const handleAddToCart = (e)=>{
        e.preventDefault();
        e.stopPropagation();
        (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$cart$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["addToCartStorage"])({
            id: p.id,
            name: p.name,
            price: p.price,
            img: imgSrc
        }, 1);
        setAdded(true);
        setTimeout(()=>setAdded(false), 1200);
    };
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "group flex flex-col",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "relative bg-[#F5F5F5] rounded h-[250px] flex items-center justify-center p-6 overflow-hidden",
                children: [
                    discountLabel && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        className: `absolute top-3 left-3 text-white text-xs px-3 py-1 rounded z-10 ${discountLabel === "New" || discountLabel === "NEW" ? "bg-[#00FF66] text-black font-medium" : "bg-[#DB4444]"}`,
                        children: discountLabel
                    }, void 0, false, {
                        fileName: "[project]/components/ProductCard.js",
                        lineNumber: 46,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "absolute top-3 right-3 flex flex-col gap-2 z-10",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                type: "button",
                                "aria-label": "Add to wishlist",
                                onClick: (e)=>{
                                    e.preventDefault();
                                    e.stopPropagation();
                                    setLiked((prev)=>!prev);
                                },
                                className: `w-8 h-8 rounded-full bg-white flex items-center justify-center shadow-sm transition ${liked ? "text-[#DB4444]" : "text-black hover:bg-[#DB4444] hover:text-white"}`,
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
                                    viewBox: "0 0 24 24",
                                    className: "w-4 h-4",
                                    fill: liked ? "currentColor" : "none",
                                    stroke: "currentColor",
                                    strokeWidth: "1.8",
                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                                        d: "M12 20.5s-7.5-4.7-9.5-9.6C1.1 7.6 3.5 4.5 7 4.5c2 0 3.7 1 5 2.5 1.3-1.5 3-2.5 5-2.5 3.5 0 5.9 3.1 4.5 6.4-2 4.9-9.5 9.6-9.5 9.6Z",
                                        strokeLinejoin: "round"
                                    }, void 0, false, {
                                        fileName: "[project]/components/ProductCard.js",
                                        lineNumber: 77,
                                        columnNumber: 15
                                    }, this)
                                }, void 0, false, {
                                    fileName: "[project]/components/ProductCard.js",
                                    lineNumber: 70,
                                    columnNumber: 13
                                }, this)
                            }, void 0, false, {
                                fileName: "[project]/components/ProductCard.js",
                                lineNumber: 58,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                                href: productHref,
                                "aria-label": `View ${p.name}`,
                                className: "w-8 h-8 rounded-full bg-white text-black flex items-center justify-center shadow-sm hover:bg-[#DB4444] hover:text-white transition",
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
                                    viewBox: "0 0 24 24",
                                    className: "w-4 h-4",
                                    fill: "none",
                                    stroke: "currentColor",
                                    strokeWidth: "1.8",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                                            d: "M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7-10-7-10-7Z"
                                        }, void 0, false, {
                                            fileName: "[project]/components/ProductCard.js",
                                            lineNumber: 96,
                                            columnNumber: 15
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("circle", {
                                            cx: "12",
                                            cy: "12",
                                            r: "3"
                                        }, void 0, false, {
                                            fileName: "[project]/components/ProductCard.js",
                                            lineNumber: 97,
                                            columnNumber: 15
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/components/ProductCard.js",
                                    lineNumber: 89,
                                    columnNumber: 13
                                }, this)
                            }, void 0, false, {
                                fileName: "[project]/components/ProductCard.js",
                                lineNumber: 84,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/components/ProductCard.js",
                        lineNumber: 57,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                        href: productHref,
                        className: "w-full h-full flex items-center justify-center",
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("img", {
                            src: imgSrc,
                            alt: p.name,
                            className: "max-h-[180px] w-auto object-contain group-hover:scale-105 transition duration-300"
                        }, void 0, false, {
                            fileName: "[project]/components/ProductCard.js",
                            lineNumber: 106,
                            columnNumber: 11
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/components/ProductCard.js",
                        lineNumber: 102,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                        type: "button",
                        onClick: handleAddToCart,
                        className: `absolute bottom-0 inset-x-0 text-white text-sm font-medium py-2.5 text-center transition duration-200 ${added ? "bg-[#DB4444] opacity-100 translate-y-0" : "bg-black hover:bg-[#DB4444] opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0"}`,
                        children: added ? "Added To Cart" : "Add To Cart"
                    }, void 0, false, {
                        fileName: "[project]/components/ProductCard.js",
                        lineNumber: 113,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/components/ProductCard.js",
                lineNumber: 44,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "pt-4 flex flex-col gap-1.5",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                        href: productHref,
                        className: "font-medium text-base text-black hover:text-[#DB4444] transition line-clamp-1",
                        children: p.name
                    }, void 0, false, {
                        fileName: "[project]/components/ProductCard.js",
                        lineNumber: 127,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "flex items-center gap-3 text-sm font-medium",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: "text-[#DB4444]",
                                children: [
                                    "$",
                                    p.price
                                ]
                            }, void 0, true, {
                                fileName: "[project]/components/ProductCard.js",
                                lineNumber: 135,
                                columnNumber: 11
                            }, this),
                            p.oldPrice && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: "line-through text-black/50",
                                children: [
                                    "$",
                                    p.oldPrice
                                ]
                            }, void 0, true, {
                                fileName: "[project]/components/ProductCard.js",
                                lineNumber: 137,
                                columnNumber: 13
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/components/ProductCard.js",
                        lineNumber: 134,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "flex items-center gap-2 text-xs",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "flex items-center text-[#FFAD33]",
                                children: [
                                    1,
                                    2,
                                    3,
                                    4,
                                    5
                                ].map((star)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        children: star <= rating ? "★" : "☆"
                                    }, star, false, {
                                        fileName: "[project]/components/ProductCard.js",
                                        lineNumber: 144,
                                        columnNumber: 15
                                    }, this))
                            }, void 0, false, {
                                fileName: "[project]/components/ProductCard.js",
                                lineNumber: 142,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: "text-black/50 font-medium",
                                children: [
                                    "(",
                                    reviews,
                                    ")"
                                ]
                            }, void 0, true, {
                                fileName: "[project]/components/ProductCard.js",
                                lineNumber: 147,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/components/ProductCard.js",
                        lineNumber: 141,
                        columnNumber: 9
                    }, this),
                    colors && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "flex items-center gap-2 mt-1",
                        children: [
                            "#FB1314",
                            "#DB4444"
                        ].map((hex, idx)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                type: "button",
                                "aria-label": "Select color",
                                onClick: ()=>setSelectedColor(idx),
                                style: {
                                    backgroundColor: hex
                                },
                                className: `w-4 h-4 rounded-full ${selectedColor === idx ? "ring-2 ring-offset-1 ring-black" : ""}`
                            }, idx, false, {
                                fileName: "[project]/components/ProductCard.js",
                                lineNumber: 153,
                                columnNumber: 15
                            }, this))
                    }, void 0, false, {
                        fileName: "[project]/components/ProductCard.js",
                        lineNumber: 151,
                        columnNumber: 11
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/components/ProductCard.js",
                lineNumber: 126,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/components/ProductCard.js",
        lineNumber: 43,
        columnNumber: 5
    }, this);
}
}),"[project]/data/products.js [app-ssr] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "categories",
    ()=>categories,
    "fashionBrands",
    ()=>fashionBrands,
    "products",
    ()=>products,
    "womanFashionSubCategories",
    ()=>womanFashionSubCategories
]);
const categories = [
    "Woman's Fashion",
    "Men's Fashion",
    "Electronics",
    "Home & Lifestyle",
    "Medicine",
    "Sports & Outdoor",
    "Baby's & Toys",
    "Groceries & Pets",
    "Health & Beauty"
];
const womanFashionSubCategories = [
    "All",
    "Women Bags"
];
const fashionBrands = [
    "COACH",
    "CHLOE",
    "THE VEIL",
    "DEMELLIER",
    "DRAGON DIFFUSION",
    "ALAIA",
    "MARC JACOBS",
    "Zara",
    "Mango",
    "H&M",
    "Vero Moda"
];
const bagCatalogItems = [
    {
        brand: "COACH",
        name: "COACH Tabby 26 Pebbled-Leather Shoulder Bag",
        price: 603,
        old: 660
    },
    {
        brand: "CHLOE",
        name: "CHLOE Moon Small Leather Saddle Bag",
        price: 1969,
        old: 2150
    },
    {
        brand: "CHLOE",
        name: "CHLOE Icons Mini Leather Shoulder Bag",
        price: 1207,
        old: 1320
    },
    {
        brand: "THE VEIL",
        name: "THE VEIL The Melt Beaded Shoulder Bag",
        price: 2794,
        old: 2990
    },
    {
        brand: "DEMELLIER",
        name: "DEMELLIER The Brooklyn Leather Shoulder Bag",
        price: 794,
        old: 850
    },
    {
        brand: "DRAGON DIFFUSION",
        name: "DRAGON DIFFUSION Borse Woven Leather Pouch Bag",
        price: 349,
        old: 395
    },
    {
        brand: "ALAIA",
        name: "ALAIA Le Teckel Medium Leather Shoulder Bag",
        price: 2667,
        old: 2850
    },
    {
        brand: "ALAIA",
        name: "ALAIA Le Coeur Soft Leather Pouch Bag",
        price: 1715,
        old: 1850
    },
    {
        brand: "ALAIA",
        name: "ALAIA Le Coeur Soft Mini Leather Pouch Bag",
        price: 826,
        old: 890
    },
    {
        brand: "ALAIA",
        name: "ALAIA Le Teckel Leather Pouch",
        price: 876,
        old: 950
    },
    {
        brand: "ALAIA",
        name: "ALAIA Mina 37 Leather Shoulder Bag",
        price: 2985,
        old: 3190
    },
    {
        brand: "ALAIA",
        name: "ALAIA Mina 20 Perforated Leather Tote Bag",
        price: 2286,
        old: 2450
    },
    {
        brand: "MARC JACOBS",
        name: "MARC JACOBS Scene Convertible Leather Mini Bag",
        price: 286,
        old: 325
    },
    {
        brand: "MARC JACOBS",
        name: "MARC JACOBS Locker Leather Shoulder Bag",
        price: 603,
        old: 660
    },
    {
        brand: "Zara",
        name: "Zara Quilted Chain Crossbody Bag",
        price: 69,
        old: 89
    },
    {
        brand: "Zara",
        name: "Zara Structured Top Handle Tote Bag",
        price: 79,
        old: 99
    },
    {
        brand: "Mango",
        name: "Mango Buckled Shoulder Bag",
        price: 74,
        old: 95
    },
    {
        brand: "H&M",
        name: "H&M Faux Leather Slouch Bag",
        price: 45,
        old: 59
    },
    {
        brand: "Vero Moda",
        name: "Vero Moda Everyday Bucket Bag",
        price: 54,
        old: 69
    }
];
const womenBagProducts = Array.from({
    length: 58
}, (_, index)=>{
    const num = index + 1;
    const preset = bagCatalogItems[index % bagCatalogItems.length];
    const cycle = Math.floor(index / bagCatalogItems.length);
    const itemName = cycle > 0 ? `${preset.name} (${preset.brand} Ed. ${cycle + 1})` : preset.name;
    const price = preset.price + cycle * 15;
    const old = preset.old + cycle * 20;
    return {
        id: 100 + num,
        img: `/products/women-bags/bag-${num}.jpg`,
        name: itemName,
        price,
        old,
        rating: 4 + num % 2,
        reviews: 35 + num * 13 % 140,
        category: "Woman's Fashion",
        subCategory: "Women Bags",
        brand: preset.brand
    };
});
const products = [
    {
        id: 1,
        img: "/products/p1.png",
        name: "HABIT HV-G92 Gamepad",
        price: 120,
        old: 160,
        rating: 5,
        reviews: 88,
        category: "Electronics",
        subCategory: "Gaming",
        brand: "Generic"
    },
    {
        id: 2,
        img: "/products/p2.png",
        name: "AK-900 Wired Keyboard",
        price: 960,
        old: 1160,
        rating: 4,
        reviews: 75,
        category: "Electronics",
        subCategory: "Accessories",
        brand: "Generic"
    },
    {
        id: 3,
        img: "/products/p3.png",
        name: "IPS LCD Gaming Monitor",
        price: 370,
        old: 400,
        rating: 5,
        reviews: 99,
        category: "Electronics",
        subCategory: "Monitors",
        brand: "Generic"
    },
    {
        id: 4,
        img: "/products/p4.png",
        name: "S-Series Comfort Chair",
        price: 375,
        old: 400,
        rating: 5,
        reviews: 99,
        category: "Home & Lifestyle",
        subCategory: "Furniture",
        brand: "Generic"
    },
    {
        id: 5,
        img: "/products/p5.png",
        name: "The north coat",
        price: 260,
        old: 360,
        rating: 5,
        reviews: 65,
        category: "Men's Fashion",
        subCategory: "Outerwear",
        brand: "The North Face"
    },
    {
        id: 6,
        img: "/products/p6.png",
        name: "Gucci duffle bag",
        price: 960,
        old: 1160,
        rating: 4,
        reviews: 65,
        category: "Woman's Fashion",
        subCategory: "Women Bags",
        brand: "Gucci"
    },
    {
        id: 7,
        img: "/products/p7.png",
        name: "RGB liquid CPU Cooler",
        price: 160,
        old: 170,
        rating: 4,
        reviews: 65,
        category: "Electronics",
        subCategory: "Components",
        brand: "Generic"
    },
    {
        id: 8,
        img: "/products/p8.png",
        name: "Small BookSelf",
        price: 360,
        old: 420,
        rating: 5,
        reviews: 65,
        category: "Home & Lifestyle",
        subCategory: "Furniture",
        brand: "Generic"
    },
    {
        id: 9,
        img: "/products/p9.png",
        name: "Breed Dry Dog Food",
        price: 100,
        old: 120,
        rating: 3,
        reviews: 35,
        category: "Groceries & Pets",
        subCategory: "Pet Food",
        brand: "Generic"
    },
    {
        id: 10,
        img: "/products/p10.png",
        name: "CANON EOS DSLR Camera",
        price: 360,
        old: 420,
        rating: 4,
        reviews: 95,
        category: "Electronics",
        subCategory: "Camera",
        brand: "Canon"
    },
    {
        id: 11,
        img: "/products/p11.png",
        name: "ASUS FHD Gaming Laptop",
        price: 700,
        old: 820,
        rating: 5,
        reviews: 325,
        category: "Electronics",
        subCategory: "Computers",
        brand: "ASUS"
    },
    {
        id: 12,
        img: "/products/p12.png",
        name: "Curly Product Set",
        price: 500,
        old: 580,
        rating: 4,
        reviews: 145,
        category: "Health & Beauty",
        subCategory: "Hair Care",
        brand: "Curology"
    },
    {
        id: 13,
        img: "/products/p13.png",
        name: "Kids Electric Car",
        price: 960,
        old: 1120,
        rating: 5,
        reviews: 65,
        category: "Baby's & Toys",
        subCategory: "Ride-On Toys",
        brand: "Generic"
    },
    {
        id: 14,
        img: "/products/p14.png",
        name: "Jr. Zoom Soccer Cleats",
        price: 1160,
        old: 1300,
        rating: 5,
        reviews: 35,
        category: "Sports & Outdoor",
        subCategory: "Footwear",
        brand: "Nike"
    },
    {
        id: 15,
        img: "/products/p15.png",
        name: "GP11 Shooter USB Gamepad",
        price: 660,
        old: 750,
        rating: 4,
        reviews: 55,
        category: "Electronics",
        subCategory: "Gaming",
        brand: "Fantech"
    },
    {
        id: 16,
        img: "/products/p16.png",
        name: "Quilted Satin Jacket",
        price: 660,
        old: 740,
        rating: 4,
        reviews: 55,
        category: "Men's Fashion",
        subCategory: "Jackets",
        brand: "Generic"
    },
    {
        id: 17,
        img: "/products/music-banner.png",
        name: "JBL Portable Wireless Speaker",
        price: 350,
        old: 420,
        rating: 5,
        reviews: 128,
        category: "Electronics",
        subCategory: "Audio",
        brand: "JBL"
    },
    ...womenBagProducts
];
})];})()

//# sourceMappingURL=_0o0hr0_hln03k._.js.map