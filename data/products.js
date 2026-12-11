export const categories = [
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

export const womanFashionSubCategories = [
  "All",
  "Women Bags",
];

export const fashionBrands = [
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
  "Vero Moda",
];

const bagCatalogItems = [
  { brand: "COACH", name: "COACH Tabby 26 Pebbled-Leather Shoulder Bag", price: 603, old: 660 },
  { brand: "CHLOE", name: "CHLOE Moon Small Leather Saddle Bag", price: 1969, old: 2150 },
  { brand: "CHLOE", name: "CHLOE Icons Mini Leather Shoulder Bag", price: 1207, old: 1320 },
  { brand: "THE VEIL", name: "THE VEIL The Melt Beaded Shoulder Bag", price: 2794, old: 2990 },
  { brand: "DEMELLIER", name: "DEMELLIER The Brooklyn Leather Shoulder Bag", price: 794, old: 850 },
  { brand: "DRAGON DIFFUSION", name: "DRAGON DIFFUSION Borse Woven Leather Pouch Bag", price: 349, old: 395 },
  { brand: "ALAIA", name: "ALAIA Le Teckel Medium Leather Shoulder Bag", price: 2667, old: 2850 },
  { brand: "ALAIA", name: "ALAIA Le Coeur Soft Leather Pouch Bag", price: 1715, old: 1850 },
  { brand: "ALAIA", name: "ALAIA Le Coeur Soft Mini Leather Pouch Bag", price: 826, old: 890 },
  { brand: "ALAIA", name: "ALAIA Le Teckel Leather Pouch", price: 876, old: 950 },
  { brand: "ALAIA", name: "ALAIA Mina 37 Leather Shoulder Bag", price: 2985, old: 3190 },
  { brand: "ALAIA", name: "ALAIA Mina 20 Perforated Leather Tote Bag", price: 2286, old: 2450 },
  { brand: "MARC JACOBS", name: "MARC JACOBS Scene Convertible Leather Mini Bag", price: 286, old: 325 },
  { brand: "MARC JACOBS", name: "MARC JACOBS Locker Leather Shoulder Bag", price: 603, old: 660 },
  { brand: "Zara", name: "Zara Quilted Chain Crossbody Bag", price: 69, old: 89 },
  { brand: "Zara", name: "Zara Structured Top Handle Tote Bag", price: 79, old: 99 },
  { brand: "Mango", name: "Mango Buckled Shoulder Bag", price: 74, old: 95 },
  { brand: "H&M", name: "H&M Faux Leather Slouch Bag", price: 45, old: 59 },
  { brand: "Vero Moda", name: "Vero Moda Everyday Bucket Bag", price: 54, old: 69 },
];

const womenBagProducts = Array.from({ length: 58 }, (_, index) => {
  const num = index + 1;
  const preset = bagCatalogItems[index % bagCatalogItems.length];
  const cycle = Math.floor(index / bagCatalogItems.length);
  const itemName =
    cycle > 0 ? `${preset.name} (${preset.brand} Ed. ${cycle + 1})` : preset.name;
  const price = preset.price + cycle * 15;
  const old = preset.old + cycle * 20;

  return {
    id: 100 + num,
    img: `/products/women-bags/bag-${num}.jpg`,
    name: itemName,
    price,
    old,
    rating: 4 + (num % 2),
    reviews: 35 + ((num * 13) % 140),
    category: "Woman's Fashion",
    subCategory: "Women Bags",
    brand: preset.brand,
  };
});

export const products = [
  { id: 1, img: "/products/p1.png", name: "HABIT HV-G92 Gamepad", price: 120, old: 160, rating: 5, reviews: 88, category: "Electronics", subCategory: "Gaming", brand: "Generic" },
  { id: 2, img: "/products/p2.png", name: "AK-900 Wired Keyboard", price: 960, old: 1160, rating: 4, reviews: 75, category: "Electronics", subCategory: "Accessories", brand: "Generic" },
  { id: 3, img: "/products/p3.png", name: "IPS LCD Gaming Monitor", price: 370, old: 400, rating: 5, reviews: 99, category: "Electronics", subCategory: "Monitors", brand: "Generic" },
  { id: 4, img: "/products/p4.png", name: "S-Series Comfort Chair", price: 375, old: 400, rating: 5, reviews: 99, category: "Home & Lifestyle", subCategory: "Furniture", brand: "Generic" },
  { id: 5, img: "/products/p5.png", name: "The north coat", price: 260, old: 360, rating: 5, reviews: 65, category: "Men's Fashion", subCategory: "Outerwear", brand: "The North Face" },
  { id: 6, img: "/products/p6.png", name: "Gucci duffle bag", price: 960, old: 1160, rating: 4, reviews: 65, category: "Woman's Fashion", subCategory: "Women Bags", brand: "Gucci" },
  { id: 7, img: "/products/p7.png", name: "RGB liquid CPU Cooler", price: 160, old: 170, rating: 4, reviews: 65, category: "Electronics", subCategory: "Components", brand: "Generic" },
  { id: 8, img: "/products/p8.png", name: "Small BookSelf", price: 360, old: 420, rating: 5, reviews: 65, category: "Home & Lifestyle", subCategory: "Furniture", brand: "Generic" },
  { id: 9, img: "/products/p9.png", name: "Breed Dry Dog Food", price: 100, old: 120, rating: 3, reviews: 35, category: "Groceries & Pets", subCategory: "Pet Food", brand: "Generic" },
  { id: 10, img: "/products/p10.png", name: "CANON EOS DSLR Camera", price: 360, old: 420, rating: 4, reviews: 95, category: "Electronics", subCategory: "Camera", brand: "Canon" },
  { id: 11, img: "/products/p11.png", name: "ASUS FHD Gaming Laptop", price: 700, old: 820, rating: 5, reviews: 325, category: "Electronics", subCategory: "Computers", brand: "ASUS" },
  { id: 12, img: "/products/p12.png", name: "Curly Product Set", price: 500, old: 580, rating: 4, reviews: 145, category: "Health & Beauty", subCategory: "Hair Care", brand: "Curology" },
  { id: 13, img: "/products/p13.png", name: "Kids Electric Car", price: 960, old: 1120, rating: 5, reviews: 65, category: "Baby's & Toys", subCategory: "Ride-On Toys", brand: "Generic" },
  { id: 14, img: "/products/p14.png", name: "Jr. Zoom Soccer Cleats", price: 1160, old: 1300, rating: 5, reviews: 35, category: "Sports & Outdoor", subCategory: "Footwear", brand: "Nike" },
  { id: 15, img: "/products/p15.png", name: "GP11 Shooter USB Gamepad", price: 660, old: 750, rating: 4, reviews: 55, category: "Electronics", subCategory: "Gaming", brand: "Fantech" },
  { id: 16, img: "/products/p16.png", name: "Quilted Satin Jacket", price: 660, old: 740, rating: 4, reviews: 55, category: "Men's Fashion", subCategory: "Jackets", brand: "Generic" },
  { id: 17, img: "/products/music-banner.png", name: "JBL Portable Wireless Speaker", price: 350, old: 420, rating: 5, reviews: 128, category: "Electronics", subCategory: "Audio", brand: "JBL" },
  ...womenBagProducts,
];