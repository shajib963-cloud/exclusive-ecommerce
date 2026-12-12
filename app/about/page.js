"use client";

import React, { useState } from "react";
import Link from "next/link";

const STATS = [
  {
    id: "sellers",
    value: "10.5k",
    label: "Sellers active our site",
    icon: (
      <svg viewBox="0 0 24 24" className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="1.8">
        <path d="M3 9l1.5-5h15L21 9" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M4 9h16v11H4z" strokeLinejoin="round" />
        <path d="M9 20v-6h6v6" strokeLinejoin="round" />
      </svg>
    ),
  },
  {
    id: "sales",
    value: "33k",
    label: "Monthly Product Sale",
    icon: (
      <svg viewBox="0 0 24 24" className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="1.8">
        <circle cx="12" cy="12" r="8" />
        <path d="M12 7.5v9M9.5 9.8c0-1.1 1.1-1.8 2.5-1.8s2.5.7 2.5 1.8-1.1 1.7-2.5 2-2.5.9-2.5 2 1.1 1.8 2.5 1.8 2.5-.7 2.5-1.8" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    id: "customers",
    value: "45.5k",
    label: "Customer active in our site",
    icon: (
      <svg viewBox="0 0 24 24" className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="1.8">
        <path d="M6 8h12l1 12H5L6 8z" strokeLinejoin="round" />
        <path d="M9 8a3 3 0 016 0" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    id: "annual",
    value: "25k",
    label: "Annual gross sale in our site",
    icon: (
      <svg viewBox="0 0 24 24" className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="1.8">
        <path d="M12 4c-3.5 0-6 2.2-6 5 0 1.4.7 2.6 1.8 3.5L6 19h12l-1.8-6.5C17.3 11.6 18 10.4 18 9c0-2.8-2.5-5-6-5z" strokeLinejoin="round" />
        <path d="M9.5 7.5h5" strokeLinecap="round" />
      </svg>
    ),
  },
];

const TEAM_MEMBERS = [
  {
    name: "Tom Cruise",
    role: "Founder & Chairman",
    img: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=800&q=80",
  },
  {
    name: "Emma Watson",
    role: "Managing Director",
    img: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=800&q=80",
  },
  {
    name: "Will Smith",
    role: "Product Designer",
    img: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=800&q=80",
  },
];

const SERVICES = [
  {
    title: "FREE AND FAST DELIVERY",
    subtitle: "Free delivery for all orders over $140",
    icon: (
      <svg viewBox="0 0 24 24" className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="1.8">
        <path d="M1 6h13v10H1z" strokeLinejoin="round" />
        <path d="M14 9h4l4 4v3h-8V9z" strokeLinejoin="round" />
        <circle cx="6.5" cy="17.5" r="2" />
        <circle cx="18.5" cy="17.5" r="2" />
      </svg>
    ),
  },
  {
    title: "24/7 CUSTOMER SERVICE",
    subtitle: "Friendly 24/7 customer support",
    icon: (
      <svg viewBox="0 0 24 24" className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="1.8">
        <path d="M4 13a8 8 0 0116 0" strokeLinecap="round" />
        <rect x="3" y="12" width="3.5" height="6" rx="1.5" />
        <rect x="17.5" y="12" width="3.5" height="6" rx="1.5" />
        <path d="M18 18a3 3 0 01-3 3h-2" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    title: "MONEY BACK GUARANTEE",
    subtitle: "We return money within 30 days",
    icon: (
      <svg viewBox="0 0 24 24" className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="1.8">
        <path d="M12 3l8 3.5v6c0 5-3.4 8.7-8 10.5-4.6-1.8-8-5.5-8-10.5v-6L12 3z" strokeLinejoin="round" />
        <path d="M9 12l2 2 4-4" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },
];

export default function AboutPage() {
  const [activeStat, setActiveStat] = useState("sales");
  const [activeDot, setActiveDot] = useState(2);

  return (
    <div style={{ backgroundColor: "#F3F3F4" }} className="min-h-screen text-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 pb-20">
        {/* Breadcrumb */}
        <nav aria-label="Breadcrumb" className="text-sm text-gray-500 mb-10 flex items-center gap-2">
          <Link href="/" className="hover:text-[#7A0026] transition">
            Home
          </Link>
          <span>/</span>
          <span className="text-gray-900 font-medium">About</span>
        </nav>

        {/* Our Story Section */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center mb-24">
          <div className="lg:col-span-6 space-y-6 pr-0 lg:pr-6">
            <h1 className="text-4xl sm:text-5xl font-semibold tracking-tight text-gray-950">
              Our Story
            </h1>
            <p className="text-sm sm:text-base leading-7 text-gray-700">
              Launched in 2015, Exclusive is South Asia&apos;s premier online shopping
              marketplace with an active presence in Bangladesh. Supported by wide range of
              tailored marketing, data and service solutions, Exclusive has 10,500 sellers
              and 300 brands and serves 3 millions customers across the region.
            </p>
            <p className="text-sm sm:text-base leading-7 text-gray-700">
              Exclusive has more than 1 Million products to offer, growing at a very fast.
              Exclusive offers a diverse assortment in categories ranging from consumer.
            </p>
          </div>

          <div className="lg:col-span-6">
            <div className="rounded-md overflow-hidden bg-[#E56B9C] shadow-xs">
              <img
                src="https://images.unsplash.com/photo-1573878222179-707f8d25be6e?auto=format&fit=crop&w=1200&q=80"
                alt="Two shoppers holding colorful shopping bags against a pink backdrop"
                className="w-full h-[360px] sm:h-[430px] object-cover object-center"
              />
            </div>
          </div>
        </section>

        {/* Stats Cards Row */}
        <section aria-label="Store statistics" className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-7 mb-24">
          {STATS.map((item) => {
            const isActive = activeStat === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setActiveStat(item.id)}
                className={`group rounded-md border px-6 py-8 flex flex-col items-center text-center transition ${
                  isActive
                    ? "bg-[#7A0026] border-[#7A0026] text-white shadow-sm"
                    : "bg-[#F7F7F7] border-gray-300/90 text-gray-900 hover:bg-[#7A0026] hover:border-[#7A0026] hover:text-white"
                }`}
              >
                <div
                  className={`w-14 h-14 rounded-full flex items-center justify-center mb-5 transition ${
                    isActive
                      ? "bg-white/20 ring-8 ring-white/10 text-white"
                      : "bg-gray-300/80 ring-8 ring-gray-200/80 text-gray-950 group-hover:bg-white/20 group-hover:ring-white/10 group-hover:text-white"
                  }`}
                >
                  {item.icon}
                </div>
                <span className="text-3xl font-bold tracking-tight mb-2">
                  {item.value}
                </span>
                <span
                  className={`text-xs sm:text-sm ${
                    isActive ? "text-white/90" : "text-gray-600 group-hover:text-white/90"
                  }`}
                >
                  {item.label}
                </span>
              </button>
            );
          })}
        </section>

        {/* Team Showcase */}
        <section aria-label="Leadership team" className="mb-24">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
            {TEAM_MEMBERS.map((member) => (
              <article key={member.name} className="flex flex-col">
                <div className="bg-[#F7F7F7] border border-gray-200/80 rounded-md h-[370px] flex items-end justify-center overflow-hidden mb-4">
                  <img
                    src={member.img}
                    alt={member.name}
                    className="w-full h-full object-cover object-top"
                  />
                </div>
                <h2 className="text-2xl font-semibold text-gray-950 tracking-tight">
                  {member.name}
                </h2>
                <p className="text-sm text-gray-600 mt-1 mb-3">{member.role}</p>
                <div className="flex items-center gap-4 text-gray-900">
                  <a
                    href="#twitter"
                    onClick={(e) => e.preventDefault()}
                    aria-label={`${member.name} on Twitter`}
                    className="hover:text-[#7A0026] transition"
                  >
                    <svg viewBox="0 0 24 24" className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="1.8">
                      <path
                        d="M22 5.8a8.4 8.4 0 01-2.4.66 4.17 4.17 0 001.83-2.3 8.34 8.34 0 01-2.64 1 4.16 4.16 0 00-7.09 3.8 11.8 11.8 0 01-8.57-4.34 4.16 4.16 0 001.29 5.55 4.13 4.13 0 01-1.88-.52v.05a4.16 4.16 0 003.34 4.08 4.2 4.2 0 01-1.88.07 4.16 4.16 0 003.89 2.89A8.35 8.35 0 012 18.58a11.77 11.77 0 006.38 1.87c7.65 0 11.84-6.34 11.84-11.84 0-.18 0-.36-.01-.54A8.46 8.46 0 0022 5.8z"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </a>
                  <a
                    href="#instagram"
                    onClick={(e) => e.preventDefault()}
                    aria-label={`${member.name} on Instagram`}
                    className="hover:text-[#7A0026] transition"
                  >
                    <svg viewBox="0 0 24 24" className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="1.8">
                      <rect x="3" y="3" width="18" height="18" rx="5" />
                      <circle cx="12" cy="12" r="4" />
                      <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
                    </svg>
                  </a>
                  <a
                    href="#linkedin"
                    onClick={(e) => e.preventDefault()}
                    aria-label={`${member.name} on LinkedIn`}
                    className="hover:text-[#7A0026] transition"
                  >
                    <svg viewBox="0 0 24 24" className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="1.8">
                      <path d="M16 8a6 6 0 016 6v7h-4v-7a2 2 0 00-4 0v7h-4v-7a6 6 0 016-6z" />
                      <rect x="2" y="9" width="4" height="12" />
                      <circle cx="4" cy="4" r="2" />
                    </svg>
                  </a>
                </div>
              </article>
            ))}
          </div>

          {/* Pagination Dots */}
          <div className="mt-8 flex items-center justify-center gap-2.5">
            {[0, 1, 2, 3, 4].map((dotIdx) => {
              const isSelected = activeDot === dotIdx;
              return (
                <button
                  key={dotIdx}
                  type="button"
                  aria-label={`Slide ${dotIdx + 1}`}
                  onClick={() => setActiveDot(dotIdx)}
                  className={`rounded-full transition ${
                    isSelected
                      ? "w-3.5 h-3.5 bg-[#7A0026] ring-2 ring-[#7A0026]/30 ring-offset-2 ring-offset-[#F3F3F4]"
                      : "w-2.5 h-2.5 bg-gray-400/80 hover:bg-gray-600"
                  }`}
                />
              );
            })}
          </div>
        </section>

        {/* Service Highlights */}
        <section aria-label="Service guarantees" className="max-w-5xl mx-auto pt-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10 text-center">
            {SERVICES.map((service) => (
              <div key={service.title} className="flex flex-col items-center">
                <div className="w-14 h-14 rounded-full bg-gray-300/80 ring-8 ring-gray-200/80 text-gray-950 flex items-center justify-center mb-5">
                  {service.icon}
                </div>
                <h3 className="text-sm sm:text-base font-bold tracking-wide text-gray-950 uppercase">
                  {service.title}
                </h3>
                <p className="text-xs sm:text-sm text-gray-600 mt-1.5">
                  {service.subtitle}
                </p>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}