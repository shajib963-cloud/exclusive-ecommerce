"use client";

import { useState } from "react";
import Link from "next/link";
import Services from "@/components/Services";

const STATS = [
  {
    id: "sellers",
    value: "10.5k",
    label: "Sellers active our site",
    icon: (
      <svg
        viewBox="0 0 24 24"
        className="w-6 h-6"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
      >
        <path d="M3 9l1.5-5h15L21 9" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M4 9h16v11H4V9Z" strokeLinejoin="round" />
        <path d="M9 20v-6h6v6" strokeLinejoin="round" />
      </svg>
    ),
  },
  {
    id: "sales",
    value: "33k",
    label: "Mopnthly Produduct Sale",
    icon: (
      <svg
        viewBox="0 0 24 24"
        className="w-6 h-6"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
      >
        <circle cx="12" cy="12" r="9" />
        <path
          d="M14.5 9.5c-.5-.8-1.4-1.2-2.5-1.2-1.7 0-2.8.8-2.8 2 0 1.3 1.1 1.8 2.8 2.2 1.8.4 2.9.9 2.9 2.3 0 1.4-1.2 2.3-2.9 2.3-1.3 0-2.3-.5-2.8-1.4"
          strokeLinecap="round"
        />
        <path d="M12 6.5v11" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    id: "customers",
    value: "45.5k",
    label: "Customer active in our site",
    icon: (
      <svg
        viewBox="0 0 24 24"
        className="w-6 h-6"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
      >
        <path d="M16 11c1.7 0 3-1.3 3-3s-1.3-3-3-3" strokeLinecap="round" />
        <path d="M18 14c1.8.4 3 1.5 3 3v2" strokeLinecap="round" />
        <circle cx="10" cy="8" r="3.5" />
        <path d="M3.5 19c0-3 2.9-5 6.5-5s6.5 2 6.5 5" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    id: "gross",
    value: "25k",
    label: "Anual gross sale in our site",
    icon: (
      <svg
        viewBox="0 0 24 24"
        className="w-6 h-6"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
      >
        <path d="M12 3v18" strokeLinecap="round" />
        <path d="M7 8h10l-1.5 6h-7L7 8Z" strokeLinejoin="round" />
        <circle cx="9.5" cy="18" r="1.2" />
        <circle cx="14.5" cy="18" r="1.2" />
      </svg>
    ),
  },
];

const INITIAL_TEAM = [
  {
    id: "founder",
    name: "Tom Cruise",
    role: "Founder & Chairman",
    img: "/products/tom-cruise.png",
  },
  {
    id: "director",
    name: "Emma Watson",
    role: "Managing Director",
    img: "/products/emma-watson.png",
  },
  {
    id: "designer",
    name: "Will Smith",
    role: "Product Designer",
    img: "/products/will-smith.png",
  },
];

export default function AboutPage() {
  const [aboutImg, setAboutImg] = useState("/products/about-section-image.png");
  const [activeStatId, setActiveStatId] = useState("sales");
  const [teamImages, setTeamImages] = useState({
    founder: "/products/tom-cruise.png",
    director: "/products/emma-watson.png",
    designer: "/products/will-smith.png",
  });

  const handleAboutImgError = () => {
    if (aboutImg === "/products/about-section-image.png") {
      setAboutImg("/products/hero.png");
    } else if (aboutImg !== "/products/ps5.png") {
      setAboutImg("/products/ps5.png");
    }
  };

  const handleTeamImgError = (memberId) => {
    setTeamImages((prev) => {
      if (prev[memberId] !== "/products/hero.png") {
        return { ...prev, [memberId]: "/products/hero.png" };
      }
      return prev;
    });
  };

  return (
    <section className="w-full bg-white py-10 md:py-14">
      <div className="max-w-[1170px] mx-auto px-4 sm:px-6 lg:px-0">
        {/* Breadcrumb */}
        <div className="flex items-center gap-2 text-sm text-black/50 mb-10">
          <Link href="/" className="hover:text-black transition">
            Home
          </Link>
          <span>/</span>
          <span className="text-black font-normal">About</span>
        </div>

        {/* Our Story Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 items-center gap-10 lg:gap-16 mb-24">
          <div className="flex flex-col gap-6">
            <h1 className="text-[36px] sm:text-[48px] font-semibold tracking-[0.04em] text-black leading-tight">
              Our Story
            </h1>
            <p className="text-[15px] leading-[26px] text-black/85">
              Launced in 2015, Exclusive is South Asia&apos;s premier online
              shopping makterplace with an active presense in Bangladesh.
              Supported by wide range of tailored marketing, data and service
              solutions, Exclusive has 10,500 sallers and 300 brands and serves
              3 millioons customers across the region.
            </p>
            <p className="text-[15px] leading-[26px] text-black/85">
              Exclusive has more than 1 Million products to offer, growing at a
              very fast. Exclusive offers a diverse assotment in categories
              ranging from consumer.
            </p>
          </div>

          <div className="w-full bg-[#EB7EA8] rounded-[4px] overflow-hidden min-h-[360px] sm:min-h-[460px] lg:min-h-[520px] flex items-center justify-center">
            <img
              src={aboutImg}
              alt="Our Story"
              onError={handleAboutImgError}
              className="w-full h-full max-h-[520px] object-cover object-center select-none"
            />
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-7 mb-24">
          {STATS.map((item) => {
            const isActive = activeStatId === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setActiveStatId(item.id)}
                className={`rounded-[4px] border px-6 py-8 flex flex-col items-center text-center transition cursor-pointer ${
                  isActive
                    ? "bg-[#DB4444] border-[#DB4444] text-white shadow-md"
                    : "bg-white border-black/25 text-black hover:bg-[#DB4444] hover:border-[#DB4444] hover:text-white group"
                }`}
              >
                <div
                  className={`w-14 h-14 rounded-full flex items-center justify-center mb-5 transition ${
                    isActive
                      ? "bg-white/25 ring-8 ring-white/15 text-white"
                      : "bg-black/15 ring-8 ring-black/5 text-black group-hover:bg-white/25 group-hover:ring-white/15 group-hover:text-white"
                  }`}
                >
                  {item.icon}
                </div>
                <span className="text-[28px] font-bold tracking-wide leading-tight">
                  {item.value}
                </span>
                <span className="text-[14px] mt-1.5 opacity-90">
                  {item.label}
                </span>
              </button>
            );
          })}
        </div>

        {/* Team Showcase */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-24">
          {INITIAL_TEAM.map((member) => (
            <div key={member.id} className="flex flex-col">
              <div className="w-full h-[390px] bg-[#F5F5F5] rounded-[4px] overflow-hidden flex items-end justify-center pt-5 px-4">
                <img
                  src={teamImages[member.id] || member.img}
                  alt={member.name}
                  onError={() => handleTeamImgError(member.id)}
                  className="max-h-full max-w-full object-contain object-bottom select-none"
                />
              </div>
              <h3 className="text-[24px] font-medium text-black mt-6">
                {member.name}
              </h3>
              <p className="text-[15px] text-black/80 mt-1">{member.role}</p>
            </div>
          ))}
        </div>

        {/* Services Strip */}
        {typeof Services === "function" && <Services />}
      </div>
    </section>
  );
}