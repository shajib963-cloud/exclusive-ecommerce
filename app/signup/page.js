"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useDispatch } from "react-redux";
import { login } from "@/store";

export default function SignUpPage() {
  const router = useRouter();
  const dispatch = useDispatch();

  const [name, setName] = useState("");
  const [contact, setContact] = useState("");
  const [password, setPassword] = useState("");
  const [imgSrc, setImgSrc] = useState("/products/sign-up-image.jpg");

  const persistUser = (userData) => {
    try {
      const nameParts = (userData.name || "Md Rimel").trim().split(/\s+/);
      const first = nameParts[0] || "Md";
      const last = nameParts.slice(1).join(" ") || "Rimel";

      window.localStorage.setItem(
        "exclusive_user",
        JSON.stringify({
          name: `${first} ${last}`,
          first,
          last,
          email: userData.email || "",
          phone: userData.phone || "",
          provider: userData.provider || "credentials",
        })
      );
      window.dispatchEvent(new Event("authUpdated"));

      if (typeof login === "function") {
        dispatch(
          login({
            first,
            last,
            email: userData.email || userData.phone || "user@exclusive.com",
          })
        );
      }
    } catch {
      // ignore storage errors
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const trimmedContact = contact.trim();
    const isEmail = trimmedContact.includes("@");

    persistUser({
      name: name.trim() || "Md Rimel",
      email: isEmail ? trimmedContact : "",
      phone: !isEmail ? trimmedContact : "",
      provider: "credentials",
    });

    router.push("/");
  };

  const handleGoogleSignUp = () => {
    persistUser({
      name: name.trim() || "Md Rimel",
      email: contact.trim().includes("@")
        ? contact.trim()
        : "google.user@exclusive.com",
      phone: "",
      provider: "google",
    });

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
              alt="Create an account shopping cart and smartphone"
              onError={handleImgError}
              className="w-full h-full max-h-[660px] object-cover object-center select-none"
            />
          </div>

          {/* Right Form Panel */}
          <div className="w-full max-w-[380px] mx-auto lg:mx-0 px-4 sm:px-0 py-4">
            <h1 className="text-[32px] sm:text-[36px] font-medium tracking-[0.03em] text-black leading-tight">
              Create an account
            </h1>
            <p className="text-[15px] text-black/85 mt-3 mb-9">
              Enter your details below
            </p>

            <form onSubmit={handleSubmit} className="flex flex-col gap-7">
              <div>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Name"
                  aria-label="Name"
                  className="w-full bg-transparent border-b border-black/35 focus:border-black pb-2.5 text-[15px] text-black placeholder:text-black/45 outline-none transition"
                />
              </div>

              <div>
                <input
                  type="text"
                  required
                  value={contact}
                  onChange={(e) => setContact(e.target.value)}
                  placeholder="Email or Phone Number"
                  aria-label="Email or Phone Number"
                  className="w-full bg-transparent border-b border-black/35 focus:border-black pb-2.5 text-[15px] text-black placeholder:text-black/45 outline-none transition"
                />
              </div>

              <div>
                <input
                  type="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Password"
                  aria-label="Password"
                  className="w-full bg-transparent border-b border-black/35 focus:border-black pb-2.5 text-[15px] text-black placeholder:text-black/45 outline-none transition"
                />
              </div>

              <div className="flex flex-col gap-4 mt-2">
                <button
                  type="submit"
                  className="w-full h-[52px] rounded bg-[#DB4444] hover:bg-[#c93838] active:scale-[0.99] text-white text-[15px] font-medium transition cursor-pointer"
                >
                  Create Account
                </button>

                <button
                  type="button"
                  onClick={handleGoogleSignUp}
                  className="w-full h-[52px] rounded border border-black/35 hover:bg-black/[0.03] active:scale-[0.99] text-black text-[15px] font-normal flex items-center justify-center gap-3.5 transition cursor-pointer"
                >
                  <svg viewBox="0 0 24 24" className="w-5 h-5 shrink-0">
                    <path
                      fill="#4285F4"
                      d="M21.35 11.1h-9.17v2.73h6.51c-.33 3.81-3.5 5.44-6.5 5.44C8.36 19.27 5 16.25 5 12c0-4.1 3.2-7.27 7.2-7.27 3.09 0 4.9 1.97 4.9 1.97L19 4.72S16.56 2 12.1 2C6.42 2 2.03 6.8 2.03 12c0 5.05 4.13 10 10.22 10 5.35 0 9.25-3.67 9.25-9.09 0-1.15-.15-1.81-.15-1.81Z"
                    />
                  </svg>
                  <span>Sign up with Google</span>
                </button>
              </div>
            </form>

            <div className="mt-8 text-center text-[15px] text-black/75">
              <span>Already have account?</span>{" "}
              <Link
                href="/login"
                className="font-medium text-black/90 underline underline-offset-8 decoration-black/60 hover:text-[#DB4444] hover:decoration-[#DB4444] ml-1.5 transition"
              >
                Log in
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}