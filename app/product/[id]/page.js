"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { products } from "@/data/products";
import ProductCard from "@/components/ProductCard";

export default function ProductDetailsPage() {
  const params = useParams();
  const rawId = params?.id;

  const [qty, setQty] = useState(1);
  const [selectedColor, setSelectedColor] = useState(0);
  const [selectedSize, setSelectedSize] = useState("M");
  const [selectedAngle, setSelectedAngle] = useState(0);
  const [addedMsg, setAddedMsg] = useState(false);

  const list = Array.isArray(products) ? products : [];
  const product =
    list.find((item) => String(item.id) === String(rawId)) || list[0] || null;

  useEffect(() => {
    setSelectedAngle(0);
    setQty(1);
  }, [rawId]);

  if (!product) {
    return (
      <div className="wrap py-20 text-center">
        <p className="text-xl font-semibold mb-4">Product not found</p>
        <Link href="/" className="btn-red inline-block">
          Back to Home
        </Link>
      </div>
    );
  }

  const baseImg = product.img || "/products/p1.png";
  const rating = Number(product.rating) || 5;
  const reviews = product.reviews ?? 88;
  const colors = ["#DB4444", "#111111"];
  const sizes = ["XS", "S", "M", "L", "XL"];

  const angleViews = [
    {
      label: "Front View",
      img: baseImg,
      transform: "rotateY(0deg) rotateX(0deg) scale(1)",
    },
    {
      label: "Left Angle",
      img: product.gallery?.[1] || baseImg,
      transform: "rotateY(-24deg) rotateX(6deg) scale(1.03)",
    },
    {
      label: "Right Angle",
      img: product.gallery?.[2] || baseImg,
      transform: "rotateY(24deg) rotateX(6deg) scale(1.03)",
    },
    {
      label: "Top Angle",
      img: product.gallery?.[3] || baseImg,
      transform: "rotateX(22deg) rotateY(-8deg) scale(1.02)",
    },
  ];

  const activeView = angleViews[selectedAngle] || angleViews[0];

  const relatedProducts = list
    .filter((item) => item.id !== product.id)
    .slice(0, 4);

  const handleAddToCart = () => {
    setAddedMsg(true);
    setTimeout(() => setAddedMsg(false), 2000);
  };

  return (
    <div className="wrap py-12">
      <div className="flex flex-wrap items-center gap-2 text-sm text-black/65 mb-10">
        <Link href="/" className="hover:text-black">
          Home
        </Link>
        <span>/</span>
        <Link
          href={`/shop?cat=${encodeURIComponent(product.cat || "Electronics")}`}
          className="hover:text-black"
        >
          {product.cat || "Products"}
        </Link>
        <span>/</span>
        <span className="text-black font-medium">{product.name}</span>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-[1.25fr_1fr] gap-12 items-start">
        {/* Left Thumbnails + Main Angle Preview */}
        <div className="grid grid-cols-1 sm:grid-cols-[96px_1fr] gap-4 items-stretch">
          <div className="flex sm:flex-col gap-3 order-2 sm:order-1">
            {angleViews.map((view, idx) => {
              const isSelected = selectedAngle === idx;
              return (
                <button
                  key={view.label}
                  type="button"
                  onClick={() => setSelectedAngle(idx)}
                  title={view.label}
                  style={{ perspective: "500px" }}
                  className={`h-20 sm:h-[112px] flex-1 sm:flex-none rounded bg-[#F5F5F5] p-2.5 flex items-center justify-center border transition overflow-hidden ${
                    isSelected
                      ? "border-[#DB4444] ring-2 ring-[#DB4444]/30"
                      : "border-transparent hover:border-black/25"
                  }`}
                >
                  <img
                    src={view.img}
                    alt={`${product.name} - ${view.label}`}
                    style={{ transform: view.transform }}
                    className="max-h-full max-w-full object-contain transition-transform duration-300"
                  />
                </button>
              );
            })}
          </div>

          <div
            style={{ perspective: "900px" }}
            className="order-1 sm:order-2 bg-[#F5F5F5] rounded-lg p-10 min-h-[380px] sm:min-h-[484px] flex flex-col items-center justify-center relative overflow-hidden"
          >
            <span className="absolute top-3 left-3 text-xs font-medium bg-white/90 text-black/75 px-3 py-1 rounded border border-black/10">
              {activeView.label}
            </span>

            <img
              src={activeView.img}
              alt={`${product.name} - ${activeView.label}`}
              style={{ transform: activeView.transform }}
              className="max-h-[340px] w-auto object-contain transition-transform duration-500 ease-out"
            />
          </div>
        </div>

        {/* Right Product Info */}
        <div className="flex flex-col">
          <h1 className="text-2xl md:text-3xl font-semibold text-black mb-3">
            {product.name}
          </h1>

          <div className="flex items-center gap-3 text-sm mb-4">
            <div className="flex items-center text-[#FFAD33]">
              {[1, 2, 3, 4, 5].map((star) => (
                <span key={star}>{star <= rating ? "★" : "☆"}</span>
              ))}
            </div>
            <span className="text-black/55">({reviews} Reviews)</span>
            <span className="text-black/30">|</span>
            <span className="text-[#00FF66] font-medium">In Stock</span>
          </div>

          <div className="flex items-center gap-4 mb-6">
            <span className="text-2xl font-semibold text-black">
              ${Number(product.price) * qty}
            </span>
            {product.oldPrice && (
              <span className="text-lg line-through text-black/45">
                ${Number(product.oldPrice) * qty}
              </span>
            )}
          </div>

          <p className="text-sm text-black/80 leading-relaxed pb-6 border-b border-black/20">
            {product.desc ||
              "High-performance product built for everyday reliability, comfort, and responsive operation."}
          </p>

          <div className="flex items-center gap-4 mt-6">
            <span className="text-base text-black">Colours:</span>
            <div className="flex items-center gap-2.5">
              {colors.map((hex, idx) => (
                <button
                  key={hex}
                  type="button"
                  aria-label="Color option"
                  onClick={() => setSelectedColor(idx)}
                  style={{ backgroundColor: hex }}
                  className={`w-5 h-5 rounded-full transition ${
                    selectedColor === idx ? "ring-2 ring-offset-2 ring-black" : ""
                  }`}
                />
              ))}
            </div>
          </div>

          <div className="flex items-center gap-4 mt-5">
            <span className="text-base text-black">Size:</span>
            <div className="flex items-center gap-2">
              {sizes.map((sz) => (
                <button
                  key={sz}
                  type="button"
                  onClick={() => setSelectedSize(sz)}
                  className={`w-9 h-8 rounded border text-xs font-medium transition ${
                    selectedSize === sz
                      ? "bg-[#DB4444] text-white border-[#DB4444]"
                      : "bg-white text-black border-black/30 hover:border-[#DB4444]"
                  }`}
                >
                  {sz}
                </button>
              ))}
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-4 mt-7">
            <div className="flex items-center border border-black/30 rounded overflow-hidden h-11">
              <button
                type="button"
                onClick={() => setQty((q) => (q > 1 ? q - 1 : 1))}
                className="w-10 h-full text-lg font-medium hover:bg-[#DB4444] hover:text-white transition"
              >
                -
              </button>
              <span className="w-14 text-center text-base font-semibold border-x border-black/30 leading-[44px]">
                {qty}
              </span>
              <button
                type="button"
                onClick={() => setQty((q) => q + 1)}
                className="w-10 h-full text-lg font-medium bg-[#DB4444] text-white hover:opacity-90 transition"
              >
                +
              </button>
            </div>

            <button
              type="button"
              onClick={handleAddToCart}
              className="btn-red h-11 px-10 rounded text-sm font-medium"
            >
              {addedMsg ? "Added to Cart!" : "Buy Now"}
            </button>
          </div>

          <div className="border border-black/30 rounded-lg mt-8 divide-y divide-black/30">
            <div className="p-4 flex items-center gap-4">
              <div className="w-8 h-8 rounded-full bg-black text-white flex items-center justify-center text-xs font-bold shrink-0">
                FD
              </div>
              <div>
                <p className="text-sm font-medium">Free Delivery</p>
                <p className="text-xs text-black/70 underline">
                  Enter your postal code for Delivery Availability
                </p>
              </div>
            </div>

            <div className="p-4 flex items-center gap-4">
              <div className="w-8 h-8 rounded-full bg-black text-white flex items-center justify-center text-xs font-bold shrink-0">
                RT
              </div>
              <div>
                <p className="text-sm font-medium">Return Delivery</p>
                <p className="text-xs text-black/70">
                  Free 30 Days Delivery Returns. Details
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {relatedProducts.length > 0 && (
        <section className="mt-24">
          <div className="flex items-center gap-3 mb-8">
            <span className="w-4 h-8 rounded bg-[#DB4444] inline-block" />
            <h2 className="text-xl font-semibold">Related Item</h2>
          </div>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {relatedProducts.map((item) => (
              <ProductCard key={item.id} p={item} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}