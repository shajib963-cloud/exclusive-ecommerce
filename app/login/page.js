"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useDispatch } from "react-redux";
import { login } from "@/store";

export default function LoginPage() {
  const router = useRouter();
  const dispatch = useDispatch();

  const [id, setId] = useState("");
  const [pw, setPw] = useState("");
  const [imgSrc, setImgSrc] = useState("/products/sign-up-image.jpg");

  const handleSubmit = (e) => {
    e.preventDefault();
    const trimmedId = id.trim();
    const isEmail = trimmedId.includes("@");

    try {
      window.localStorage.setItem(
        "exclusive_user",
        JSON.stringify({
          name: "Md Rimel",
          first: "Md",
          last: "Rimel",
          email: isEmail ? trimmedId : "",
          phone: !isEmail ? trimmedId : "",
        })
      );
      window.dispatchEvent(new Event("authUpdated"));
    } catch {
      // ignore storage errors
    }

    if (typeof login === "function") {
      dispatch(
        login({
          first: "Md",
          last: "Rimel",
          email: trimmedId,
        })
      );
    }

    router.push("/");
  };

  const handleImgError = () => {
    if (imgSrc === "/products/sign-up-image.jpg") {
      setImgSrc("/products/hero.png");
    } else if (imgSrc !== "/products/ps5.png") {
      setImgSrc("/products/ps5.png");
    }
  };

  return (
    <section className="w-full bg-white py-10 md:py-14">
      <div className="max-w-[1440px] mx-auto pr-4 sm:pr-8 lg:pr-16">
        <div className="grid grid-cols-1 lg:grid-cols-[1.12fr_0.88fr] items-center gap-10 lg:gap-16">
          {/* Left Visual Panel */}
          <div className="w-full bg-[#CBE4E8] min-h-[420px] sm:min-h-[540px] lg:min-h-[660px] flex items-center justify-center overflow-hidden rounded-r-sm lg:rounded-r">
            <img
              src={imgSrc}
              alt="Log in to Exclusive shopping cart and smartphone"
              onError={handleImgError}
              className="w-full h-full max-h-[660px] object-cover object-center select-none"
            />
          </div>

          {/* Right Login Form Panel */}
          <div className="w-full max-w-[380px] mx-auto lg:mx-0 px-4 sm:px-0 py-4">
            <h1 className="text-[32px] sm:text-[36px] font-medium tracking-[0.03em] text-black leading-tight">
              Log in to Exclusive
            </h1>
            <p className="text-[15px] text-black/85 mt-3 mb-9">
              Enter your details below
            </p>

            <form onSubmit={handleSubmit} className="flex flex-col gap-7">
              <div>
                <input
                  type="text"
                  required
                  value={id}
                  onChange={(e) => setId(e.target.value)}
                  placeholder="Email or Phone Number"
                  aria-label="Email or Phone Number"
                  className="w-full bg-transparent border-b border-black/35 focus:border-black pb-2.5 text-[15px] text-black placeholder:text-black/45 outline-none transition"
                />
              </div>

              <div>
                <input
                  type="password"
                  required
                  value={pw}
                  onChange={(e) => setPw(e.target.value)}
                  placeholder="Password"
                  aria-label="Password"
                  className="w-full bg-transparent border-b border-black/35 focus:border-black pb-2.5 text-[15px] text-black placeholder:text-black/45 outline-none transition"
                />
              </div>

              <div className="flex items-center justify-between gap-4 mt-3">
                <button
                  type="submit"
                  className="h-[52px] px-11 rounded bg-[#DB4444] hover:bg-[#c93838] active:scale-[0.99] text-white text-[15px] font-medium transition cursor-pointer"
                >
                  Log In
                </button>

                <Link
                  href="/signup"
                  className="text-[15px] text-[#DB4444] hover:underline underline-offset-4 transition"
                >
                  Forget Password?
                </Link>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}