"use client";

import React, { useRef } from "react";
import Link from "next/link";

const BROWSE_CATEGORIES = [
  {
    id: "phones",
    label: "Phones",
    href: "/shop?cat=Electronics&sub=Phone",
    icon: "phone",
  },
  {
    id: "computers",
    label: "Computers",
    href: "/shop?cat=Electronics&sub=Computer",
    icon: "computer",
  },
  {
    id: "smartwatch",
    label: "SmartWatch",
    href: "/shop?cat=Electronics&sub=SmartWatch",
    icon: "smartwatch",
  },
  {
    id: "camera",
    label: "Camera",
    href: "/shop?cat=Electronics&sub=Camera",
    icon: "camera",
  },
  {
    id: "headphones",
    label: "HeadPhones",
    href: "/shop?cat=Electronics&sub=Headphones",
    icon: "headphones",
  },
  {
    id: "gaming",
    label: "Gaming",
    href: "/shop?cat=Electronics&sub=Gaming",
    icon: "gaming",
  },
];

function CategoryIcon({ type }) {
  switch (type) {
    case "phone":
      return (
        <svg
          viewBox="0 0 24 24"
          className="w-8 h-8"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.6"
        >
          <rect x="7" y="2.5" width="10" height="19" rx="2" />
          <line x1="10.5" y1="5.5" x2="13.5" y2="5.5" strokeLinecap="round" />
          <circle cx="12" cy="18.2" r="0.8" fill="currentColor" />
        </svg>
      );
    case "computer":
      return (
        <svg
          viewBox="0 0 24 24"
          className="w-8 h-8"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.6"
        >
          <rect x="3" y="4" width="18" height="12.5" rx="1.5" />
          <line x1="9" y1="20" x2="15" y2="20" strokeLinecap="round" />
          <line x1="12" y1="16.5" x2="12" y2="20" strokeLinecap="round" />
        </svg>
      );
    case "smartwatch":
      return (
        <svg
          viewBox="0 0 24 24"
          className="w-8 h-8"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.6"
        >
          <path d="M9 2.5h6l.7 4h-7.4L9 2.5Z" strokeLinejoin="round" />
          <path d="M9 21.5h6l.7-4h-7.4L9 21.5Z" strokeLinejoin="round" />
          <rect x="6.5" y="6.5" width="11" height="11" rx="2.5" />
          <line x1="10.5" y1="10" x2="10.5" y2="14" strokeLinecap="round" />
          <line x1="13.5" y1="11" x2="13.5" y2="13" strokeLinecap="round" />
        </svg>
      );
    case "camera":
      return (
        <svg
          viewBox="0 0 24 24"
          className="w-8 h-8"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.6"
        >
          <path
            d="M4.5 7.5h3l1.4-2.5h6.2l1.4 2.5h3a1.5 1.5 0 0 1 1.5 1.5v9.5a1.5 1.5 0 0 1-1.5 1.5h-15A1.5 1.5 0 0 1 3 18.5V9a1.5 1.5 0 0 1 1.5-1.5Z"
            strokeLinejoin="round"
          />
          <circle cx="12" cy="13.2" r="3.2" />
          <circle cx="17.8" cy="10.2" r="0.8" fill="currentColor" />
        </svg>
      );
    case "headphones":
      return (
        <svg
          viewBox="0 0 24 24"
          className="w-8 h-8"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.6"
        >
          <path
            d="M4.5 13v-1a7.5 7.5 0 0 1 15 0v1"
            strokeLinecap="round"
          />
          <rect x="3" y="12.5" width="3.5" height="6.5" rx="1.5" />
          <rect x="17.5" y="12.5" width="3.5" height="6.5" rx="1.5" />
        </svg>
      );
    case "gaming":
    default:
      return (
        <svg
          viewBox="0 0 24 24"
          className="w-8 h-8"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.6"
        >
          <path
            d="M6.5 8.5h11a4 4 0 0 1 3.9 4.9l-.8 3.6a2.5 2.5 0 0 1-4.1 1.3L14 16.8h-4l-1.5 1.5a2.5 2.5 0 0 1-4.1-1.3l-.8-3.6a4 4 0 0 1 3.9-4.9Z"
            strokeLinejoin="round"
          />
          <line x1="8.5" y1="11.5" x2="8.5" y2="14.5" strokeLinecap="round" />
          <line x1="7" y1="13" x2="10" y2="13" strokeLinecap="round" />
          <circle cx="15.5" cy="12" r="0.8" fill="currentColor" />
          <circle cx="17.5" cy="13.8" r="0.8" fill="currentColor" />
        </svg>
      );
  }
}

export default function BrowseByCategory() {
  const scrollRef = useRef(null);

  const handleScroll = (direction) => {
    if (!scrollRef.current) return;
    scrollRef.current.scrollBy({
      left: direction === "left" ? -320 : 320,
      behavior: "smooth",
    });
  };

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 border-b border-gray-200">
      <div className="flex items-center gap-3 mb-4">
        <span className="w-5 h-10 rounded bg-[#DB4444] inline-block" />
        <span className="text-sm font-semibold text-[#DB4444]">
          Categories
        </span>
      </div>

      <div className="flex items-center justify-between gap-4 mb-8">
        <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-gray-900">
          Browse By Category
        </h2>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => handleScroll("left")}
            aria-label="Scroll categories left"
            className="w-10 h-10 rounded-full bg-gray-100 hover:bg-gray-200 text-gray-800 flex items-center justify-center transition"
          >
            ←
          </button>
          <button
            type="button"
            onClick={() => handleScroll("right")}
            aria-label="Scroll categories right"
            className="w-10 h-10 rounded-full bg-gray-100 hover:bg-gray-200 text-gray-800 flex items-center justify-center transition"
          >
            →
          </button>
        </div>
      </div>

      <div
        ref={scrollRef}
        className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-5"
      >
        {BROWSE_CATEGORIES.map((item) => (
          <Link
            key={item.id}
            href={item.href}
            className="group h-36 rounded border border-gray-300 bg-white hover:bg-[#DB4444] hover:border-[#DB4444] transition flex flex-col items-center justify-center gap-3 px-3 text-center"
          >
            <div className="text-gray-900 group-hover:text-white transition">
              <CategoryIcon type={item.icon} />
            </div>
            <span className="text-sm font-medium text-gray-900 group-hover:text-white transition">
              {item.label}
            </span>
          </Link>
        ))}
      </div>
    </section>
  );
}