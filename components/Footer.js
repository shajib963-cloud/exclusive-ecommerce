"use client";

import { useState } from "react";
import Link from "next/link";

export default function Footer() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubscribed(true);
    setEmail("");
  };

  return (
    <footer className="w-full bg-black text-white mt-24">
      <div className="max-w-[1170px] mx-auto px-4 sm:px-6 lg:px-0 pt-20 pb-14">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-[1.25fr_1.15fr_0.9fr_0.9fr_1.25fr] gap-10 lg:gap-8 items-start">
          {/* Column 1: Exclusive & Subscribe */}
          <div className="flex flex-col">
            <Link
              href="/"
              className="text-[24px] font-bold tracking-[0.03em] text-white"
            >
              Exclusive
            </Link>
            <h2 className="text-[20px] font-medium text-white mt-6">
              Subscribe
            </h2>
            <p className="text-[15px] text-white/90 mt-4 mb-4">
              Get 10% off your first order
            </p>

            <form
              onSubmit={handleSubscribe}
              className="flex items-center justify-between w-full max-w-[217px] h-[48px] px-4 rounded-[4px] border-[1.5px] border-white bg-black focus-within:border-[#DB4444] transition"
            >
              <input
                type="email"
                required
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  if (subscribed) setSubscribed(false);
                }}
                placeholder="Enter your email"
                aria-label="Enter your email"
                className="w-full bg-transparent text-[14px] text-white placeholder:text-[#A0A0A0] outline-none pr-2"
              />
              <button
                type="submit"
                aria-label="Subscribe"
                className="text-white hover:text-[#DB4444] transition shrink-0 cursor-pointer flex items-center justify-center"
              >
                <svg
                  viewBox="0 0 24 24"
                  className="w-5 h-5"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                >
                  <path
                    d="M3 11.5 21 3l-8.5 18-2.7-6.8L3 11.5Z"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <path
                    d="M21 3 9.8 14.2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </button>
            </form>

            {subscribed && (
              <p className="text-xs text-[#47B486] mt-2">
                Subscribed! Enjoy 10% off.
              </p>
            )}
          </div>

          {/* Column 2: Support */}
          <div className="flex flex-col">
            <h3 className="text-[20px] font-medium text-white mb-6">
              Support
            </h3>
            <div className="flex flex-col gap-4 text-[15px] leading-[24px] text-white/90">
              <p className="max-w-[190px]">
                111 Bijoy sarani, Dhaka, DH 1515, Bangladesh.
              </p>
              <a
                href="mailto:shajib963@gmail.com"
                className="hover:text-white hover:underline underline-offset-4 transition w-fit"
              >
                shajib963@gmail.com
              </a>
              <a
                href="tel:+88015888889999"
                className="hover:text-white hover:underline underline-offset-4 transition w-fit"
              >
                +88015-88888-9999
              </a>
            </div>
          </div>

          {/* Column 3: Account */}
          <div className="flex flex-col">
            <h3 className="text-[20px] font-medium text-white mb-6">
              Account
            </h3>
            <ul className="flex flex-col gap-3.5 text-[15px] text-white/90">
              <li>
                <Link
                  href="/account"
                  className="hover:text-white hover:underline underline-offset-4 transition"
                >
                  My Account
                </Link>
              </li>
              <li>
                <div className="flex items-center gap-1.5 flex-wrap">
                  <Link
                    href="/login"
                    className="hover:text-white hover:underline underline-offset-4 transition"
                  >
                    Login
                  </Link>
                  <span className="text-white/60">/</span>
                  <Link
                    href="/signup"
                    className="hover:text-white hover:underline underline-offset-4 transition"
                  >
                    Register
                  </Link>
                </div>
              </li>
              <li>
                <Link
                  href="/cart"
                  className="hover:text-white hover:underline underline-offset-4 transition"
                >
                  Cart
                </Link>
              </li>
              <li>
                <Link
                  href="/wishlist"
                  className="hover:text-white hover:underline underline-offset-4 transition"
                >
                  Wishlist
                </Link>
              </li>
              <li>
                <Link
                  href="/shop"
                  className="hover:text-white hover:underline underline-offset-4 transition"
                >
                  Shop
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 4: Quick Link */}
          <div className="flex flex-col">
            <h3 className="text-[20px] font-medium text-white mb-6">
              Quick Link
            </h3>
            <ul className="flex flex-col gap-3.5 text-[15px] text-white/90">
              <li>
                <Link
                  href="/privacy-policy"
                  className="hover:text-white hover:underline underline-offset-4 transition"
                >
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link
                  href="/terms"
                  className="hover:text-white hover:underline underline-offset-4 transition"
                >
                  Terms Of Use
                </Link>
              </li>
              <li>
                <Link
                  href="/faq"
                  className="hover:text-white hover:underline underline-offset-4 transition"
                >
                  FAQ
                </Link>
              </li>
              <li>
                <Link
                  href="/contact"
                  className="hover:text-white hover:underline underline-offset-4 transition"
                >
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 5: Download App & Socials */}
          <div className="flex flex-col">
            <h3 className="text-[20px] font-medium text-white mb-6">
              Download App
            </h3>
            <p className="text-[12px] font-medium text-[#AFAFAF] mb-2.5">
              Save $3 with App New User Only
            </p>

            <div className="flex items-center gap-2.5">
              {/* QR Code Box */}
              <div className="w-[80px] h-[80px] bg-white p-1 rounded-[3px] shrink-0 flex items-center justify-center">
                <svg
                  viewBox="0 0 29 29"
                  className="w-full h-full text-black"
                  fill="currentColor"
                  aria-label="Download App QR Code"
                >
                  <path d="M1 1h7v7H1V1zm1 1v5h5V2H2zm1.5 1.5h2v2h-2v-2z" />
                  <path d="M21 1h7v7h-7V1zm1 1v5h5V2h-5zm1.5 1.5h2v2h-2v-2z" />
                  <path d="M1 21h7v7H1v-7zm1 1v5h5v-5H2zm1.5 1.5h2v2h-2v-2z" />
                  <path d="M10 1h2v2h-2V1zm4 0h2v3h-2V1zm3 2h2v2h-2V3zm-7 3h3v2h-3V6zm4 1h2v2h-2V7zm-5 3h2v3H9v-3zm4 0h3v2h-3v-2zm4-1h2v4h-2V9zm4 1h2v2h-2v-2zm3 0h3v3h-3v-3zM1 10h2v2H1v-2zm4 0h3v2H5v-2zm6 4h2v2h-2v-2zm4 0h2v3h-2v-3zm4 1h3v2h-3v-2zm4 0h2v2h-2v-2zM2 14h3v2H2v-2zm5 1h2v3H7v-3zm-5 3h2v2H2v-2zm8 1h2v3h-2v-3zm4 0h3v2h-3v-2zm4 0h2v3h-2v-3zm4 1h2v3h-2v-3zm3 0h2v2h-2v-2zM10 24h3v2h-3v-2zm4 1h2v3h-2v-3zm3-1h2v2h-2v-2zm2 3h4v1h-4v-1zm5-2h3v3h-3v-3z" />
                </svg>
              </div>

              {/* Google Play & App Store Badges */}
              <div className="flex flex-col justify-between h-[80px] gap-2">
                <a
                  href="https://play.google.com/store"
                  target="_blank"
                  rel="noreferrer"
                  aria-label="Get it on Google Play"
                  className="flex items-center gap-2 h-[36px] w-[114px] px-2 rounded-[4px] border border-white/75 bg-black hover:bg-white/10 transition"
                >
                  <svg viewBox="0 0 24 24" className="w-5 h-5 shrink-0">
                    <path
                      fill="#4285F4"
                      d="M3.6 2.4c-.2.3-.4.7-.4 1.3v16.6c0 .6.1 1 .4 1.3l.1.1 9.3-9.3v-.2L3.7 2.3l-.1.1Z"
                    />
                    <path
                      fill="#34A853"
                      d="m16.1 15.1-3.1-3.1v-.2l3.1-3.1.1.1 3.7 2.1c1.1.6 1.1 1.6 0 2.2l-3.7 2.1-.1-.1Z"
                    />
                    <path
                      fill="#FBBC05"
                      d="m16.2 15-3.2-3.2L3.6 21.2c.3.4.9.4 1.6 0l11-6.2Z"
                    />
                    <path
                      fill="#EA4335"
                      d="M16.2 9 5.2 2.8c-.7-.4-1.3-.3-1.6 0l9.4 9.4 3.2-3.2Z"
                    />
                  </svg>
                  <div className="leading-none text-left">
                    <span className="block text-[7px] uppercase tracking-wider text-white/80">
                      GET IT ON
                    </span>
                    <span className="block text-[11px] font-semibold tracking-tight text-white mt-0.5">
                      Google Play
                    </span>
                  </div>
                </a>

                <a
                  href="https://www.apple.com/app-store/"
                  target="_blank"
                  rel="noreferrer"
                  aria-label="Download on the App Store"
                  className="flex items-center gap-2 h-[36px] w-[114px] px-2 rounded-[4px] border border-white/75 bg-black hover:bg-white/10 transition"
                >
                  <svg
                    viewBox="0 0 24 24"
                    className="w-5 h-5 shrink-0 text-white"
                    fill="currentColor"
                  >
                    <path d="M16.365 1.43c0 1.14-.493 2.27-1.177 3.08-.744.9-1.99 1.57-2.987 1.57-.12 0-.23-.02-.3-.03-.01-.06-.04-.22-.04-.39 0-1.15.572-2.27 1.206-2.98.804-.94 2.142-1.64 3.248-1.68.03.13.05.28.05.43zm4.565 15.71c-.03.07-.463 1.58-1.518 3.12-.945 1.34-1.94 2.71-3.43 2.71-1.517 0-1.9-.88-3.63-.88-1.698 0-2.302.91-3.67.91-1.377 0-2.332-1.26-3.428-2.8-1.287-1.82-2.323-4.63-2.323-7.28 0-4.28 2.797-6.55 5.552-6.55 1.448 0 2.675.95 3.6.95.865 0 2.222-1.01 3.902-1.01.613 0 2.886.06 4.374 2.19-.13.09-2.383 1.37-2.383 4.19 0 3.26 2.854 4.42 2.955 4.45z" />
                  </svg>
                  <div className="leading-none text-left">
                    <span className="block text-[7px] text-white/80">
                      Download on the
                    </span>
                    <span className="block text-[11px] font-semibold tracking-tight text-white mt-0.5">
                      App Store
                    </span>
                  </div>
                </a>
              </div>
            </div>

            {/* Social Media Icons: Facebook, Twitter, Instagram, LinkedIn */}
            <div className="flex items-center gap-6 mt-6">
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noreferrer"
                aria-label="Facebook"
                className="text-white hover:text-[#DB4444] transition"
              >
                <svg
                  viewBox="0 0 24 24"
                  className="w-5 h-5"
                  fill="currentColor"
                >
                  <path d="M13.5 21v-8.2h2.7l.4-3.2h-3.1V7.5c0-.9.3-1.6 1.6-1.6h1.7V3.1c-.3 0-1.3-.1-2.5-.1-2.5 0-4.2 1.5-4.2 4.3v2.3H7.5v3.2h2.8V21h3.2Z" />
                </svg>
              </a>

              <a
                href="https://twitter.com"
                target="_blank"
                rel="noreferrer"
                aria-label="Twitter"
                className="text-white hover:text-[#DB4444] transition"
              >
                <svg
                  viewBox="0 0 24 24"
                  className="w-5 h-5"
                  fill="currentColor"
                >
                  <path d="M22.46 6c-.77.35-1.6.58-2.46.69.88-.53 1.56-1.37 1.88-2.38-.83.5-1.75.85-2.72 1.05C18.37 4.5 17.26 4 16 4c-2.35 0-4.27 1.92-4.27 4.29 0 .34.04.67.11.98C8.28 9.09 5.11 7.38 3 4.79c-.37.63-.58 1.37-.58 2.15 0 1.49.75 2.81 1.91 3.56-.71 0-1.37-.2-1.95-.5v.03c0 2.08 1.48 3.82 3.44 4.21a4.22 4.22 0 0 1-1.93.07 4.28 4.28 0 0 0 4 2.98 8.521 8.521 0 0 1-5.33 1.84c-.34 0-.68-.02-1.02-.06C3.44 20.29 5.7 21 8.12 21 16 21 20.33 14.46 20.33 8.79c0-.19 0-.37-.01-.56.84-.6 1.56-1.36 2.14-2.23Z" />
                </svg>
              </a>

              <a
                href="https://instagram.com"
                target="_blank"
                rel="noreferrer"
                aria-label="Instagram"
                className="text-white hover:text-[#DB4444] transition"
              >
                <svg
                  viewBox="0 0 24 24"
                  className="w-5 h-5"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.9"
                >
                  <rect x="3" y="3" width="18" height="18" rx="5" />
                  <circle cx="12" cy="12" r="4" />
                  <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
                </svg>
              </a>

              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn"
                className="text-white hover:text-[#DB4444] transition"
              >
                <svg
                  viewBox="0 0 24 24"
                  className="w-5 h-5"
                  fill="currentColor"
                >
                  <path d="M6.94 8.5H3.56V19.5h3.38V8.5ZM5.25 3.5a1.97 1.97 0 1 0 0 3.94 1.97 1.97 0 0 0 0-3.94ZM20.44 13.02c0-2.78-1.48-4.07-3.46-4.07-1.6 0-2.31.88-2.71 1.5v-1.28h-3.38c.04.96 0 11 0 11h3.38v-6.14c0-.33.02-.66.12-.89.27-.66.87-1.35 1.89-1.35 1.33 0 1.86 1.02 1.86 2.51v5.88h3.38v-6.52Z" />
                </svg>
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Copyright Bar */}
      <div className="border-t border-white/10 py-4 px-4 text-center">
        <p className="text-[14px] text-white/35">
          © Copyright Shajib963 2026. All right reserved
        </p>
      </div>
    </footer>
  );
}