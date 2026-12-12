"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useDispatch, useSelector } from "react-redux";
import { login } from "@/store";

const DEFAULT_PROFILE = {
  firstName: "Md",
  lastName: "Shajib",
  email: "shajib963@gmail.com",
  address: "Dhaka, Bangladesh",
};

export default function AccountPage() {
  const dispatch = useDispatch();
  const reduxUser = useSelector((state) => state?.user || state?.auth?.user || null);

  const [activeNav, setActiveNav] = useState("profile");
  const [firstName, setFirstName] = useState(DEFAULT_PROFILE.firstName);
  const [lastName, setLastName] = useState(DEFAULT_PROFILE.lastName);
  const [email, setEmail] = useState(DEFAULT_PROFILE.email);
  const [address, setAddress] = useState(DEFAULT_PROFILE.address);

  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [statusMessage, setStatusMessage] = useState("");

  useEffect(() => {
    try {
      const savedRaw = window.localStorage.getItem("exclusive_user");
      const savedUser = savedRaw ? JSON.parse(savedRaw) : null;

      const resolvedFirst =
        savedUser?.firstName ||
        savedUser?.first ||
        reduxUser?.firstName ||
        reduxUser?.first ||
        DEFAULT_PROFILE.firstName;

      const resolvedLast =
        savedUser?.lastName ||
        savedUser?.last ||
        reduxUser?.lastName ||
        reduxUser?.last ||
        DEFAULT_PROFILE.lastName;

      const resolvedEmail =
        savedUser?.email || reduxUser?.email || DEFAULT_PROFILE.email;

      const resolvedAddress =
        savedUser?.address || reduxUser?.address || DEFAULT_PROFILE.address;

      setFirstName(resolvedFirst);
      setLastName(resolvedLast);
      setEmail(resolvedEmail);
      setAddress(resolvedAddress);
    } catch {
      // ignore storage errors
    }
  }, [reduxUser]);

  const fullName = `${firstName} ${lastName}`.trim() || "Md Shajib";

  const handleSaveChanges = (e) => {
    e.preventDefault();

    if (newPassword && newPassword !== confirmPassword) {
      setStatusMessage("New password and confirm password do not match.");
      return;
    }

    const updatedUser = {
      name: `${firstName.trim() || "Md"} ${lastName.trim() || "Shajib"}`.trim(),
      first: firstName.trim() || "Md",
      last: lastName.trim() || "Shajib",
      firstName: firstName.trim() || "Md",
      lastName: lastName.trim() || "Shajib",
      email: email.trim() || "shajib963@gmail.com",
      address: address.trim() || "Dhaka, Bangladesh",
    };

    try {
      window.localStorage.setItem("exclusive_user", JSON.stringify(updatedUser));
      window.dispatchEvent(new Event("authUpdated"));
    } catch {
      // ignore storage errors
    }

    if (typeof login === "function") {
      dispatch(
        login({
          first: updatedUser.first,
          last: updatedUser.last,
          email: updatedUser.email,
        })
      );
    }

    setCurrentPassword("");
    setNewPassword("");
    setConfirmPassword("");
    setStatusMessage("Profile changes saved successfully.");
  };

  const handleCancel = () => {
    setFirstName(DEFAULT_PROFILE.firstName);
    setLastName(DEFAULT_PROFILE.lastName);
    setEmail(DEFAULT_PROFILE.email);
    setAddress(DEFAULT_PROFILE.address);
    setCurrentPassword("");
    setNewPassword("");
    setConfirmPassword("");
    setStatusMessage("");
  };

  return (
    <section className="w-full bg-white py-12 md:py-16">
      <div className="max-w-[1170px] mx-auto px-4 sm:px-6 lg:px-0">
        {/* Top Breadcrumb & Welcome Greeting */}
        <div className="flex flex-wrap items-center justify-between gap-4 mb-12">
          <div className="flex items-center gap-2 text-sm text-black/50">
            <Link href="/" className="hover:text-black transition">
              Home
            </Link>
            <span>/</span>
            <span className="text-black font-normal">My Account</span>
          </div>

          <p className="text-sm text-black">
            Welcome!{" "}
            <span className="text-[#DB4444] font-medium">{fullName}</span>
          </p>
        </div>

        {/* Main Account Layout: Left Sidebar + Right Profile Card */}
        <div className="grid grid-cols-1 lg:grid-cols-[240px_1fr] gap-10 lg:gap-16 items-start">
          {/* Left Sidebar */}
          <aside className="flex flex-col gap-6 text-[15px]">
            <div>
              <h2 className="font-medium text-black mb-3.5">
                Manage My Account
              </h2>
              <ul className="flex flex-col gap-2.5 pl-5 text-sm">
                <li>
                  <button
                    type="button"
                    onClick={() => setActiveNav("profile")}
                    className={`transition cursor-pointer ${
                      activeNav === "profile"
                        ? "text-[#DB4444] font-medium"
                        : "text-black/55 hover:text-black"
                    }`}
                  >
                    My Profile
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => setActiveNav("address")}
                    className={`transition cursor-pointer ${
                      activeNav === "address"
                        ? "text-[#DB4444] font-medium"
                        : "text-black/55 hover:text-black"
                    }`}
                  >
                    Address Book
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => setActiveNav("payment")}
                    className={`transition cursor-pointer ${
                      activeNav === "payment"
                        ? "text-[#DB4444] font-medium"
                        : "text-black/55 hover:text-black"
                    }`}
                  >
                    My Payment Options
                  </button>
                </li>
              </ul>
            </div>

            <div>
              <h2 className="font-medium text-black mb-3.5">My Orders</h2>
              <ul className="flex flex-col gap-2.5 pl-5 text-sm">
                <li>
                  <button
                    type="button"
                    onClick={() => setActiveNav("returns")}
                    className={`transition cursor-pointer ${
                      activeNav === "returns"
                        ? "text-[#DB4444] font-medium"
                        : "text-black/55 hover:text-black"
                    }`}
                  >
                    My Returns
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => setActiveNav("cancellations")}
                    className={`transition cursor-pointer ${
                      activeNav === "cancellations"
                        ? "text-[#DB4444] font-medium"
                        : "text-black/55 hover:text-black"
                    }`}
                  >
                    My Cancellations
                  </button>
                </li>
              </ul>
            </div>

            <div>
              <Link
                href="/wishlist"
                className="font-medium text-black hover:text-[#DB4444] transition"
              >
                My WishList
              </Link>
            </div>
          </aside>

          {/* Right Form Card */}
          <div className="bg-white rounded-[4px] shadow-[0_1px_13px_rgba(0,0,0,0.05)] border border-black/[0.03] px-6 sm:px-14 lg:px-20 py-10">
            <h1 className="text-[20px] font-medium text-[#DB4444] mb-5">
              Edit Your Profile
            </h1>

            <form onSubmit={handleSaveChanges} className="flex flex-col gap-6">
              {/* Row 1: First Name & Last Name */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 sm:gap-10">
                <div className="flex flex-col gap-2">
                  <label
                    htmlFor="firstName"
                    className="text-[15px] text-black"
                  >
                    First Name
                  </label>
                  <input
                    id="firstName"
                    type="text"
                    value={firstName}
                    onChange={(e) => setFirstName(e.target.value)}
                    className="w-full h-[50px] px-4 rounded-[4px] bg-[#F5F5F5] text-[15px] text-black/80 outline-none focus:ring-1 focus:ring-black/25 transition"
                  />
                </div>

                <div className="flex flex-col gap-2">
                  <label htmlFor="lastName" className="text-[15px] text-black">
                    Last Name
                  </label>
                  <input
                    id="lastName"
                    type="text"
                    value={lastName}
                    onChange={(e) => setLastName(e.target.value)}
                    className="w-full h-[50px] px-4 rounded-[4px] bg-[#F5F5F5] text-[15px] text-black/80 outline-none focus:ring-1 focus:ring-black/25 transition"
                  />
                </div>
              </div>

              {/* Row 2: Email & Address */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 sm:gap-10">
                <div className="flex flex-col gap-2">
                  <label htmlFor="email" className="text-[15px] text-black">
                    Email
                  </label>
                  <input
                    id="email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full h-[50px] px-4 rounded-[4px] bg-[#F5F5F5] text-[15px] text-black/80 outline-none focus:ring-1 focus:ring-black/25 transition"
                  />
                </div>

                <div className="flex flex-col gap-2">
                  <label htmlFor="address" className="text-[15px] text-black">
                    Address
                  </label>
                  <input
                    id="address"
                    type="text"
                    value={address}
                    onChange={(e) => setAddress(e.target.value)}
                    className="w-full h-[50px] px-4 rounded-[4px] bg-[#F5F5F5] text-[15px] text-black/80 outline-none focus:ring-1 focus:ring-black/25 transition"
                  />
                </div>
              </div>

              {/* Password Changes */}
              <div className="flex flex-col gap-3 mt-1">
                <p className="text-[15px] text-black">Password Changes</p>

                <input
                  type="password"
                  value={currentPassword}
                  onChange={(e) => setCurrentPassword(e.target.value)}
                  placeholder="Current password"
                  aria-label="Current Password"
                  className="w-full h-[50px] px-4 rounded-[4px] bg-[#F5F5F5] text-[15px] text-black placeholder:text-black/45 outline-none focus:ring-1 focus:ring-black/25 transition"
                />

                <input
                  type="password"
                  value={newPassword}
                  onChange={(e) => setNewPassword(e.target.value)}
                  placeholder="New password"
                  aria-label="New Password"
                  className="w-full h-[50px] px-4 rounded-[4px] bg-[#F5F5F5] text-[15px] text-black placeholder:text-black/45 outline-none focus:ring-1 focus:ring-black/25 transition"
                />

                <input
                  type="password"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  placeholder="Confirm New password"
                  aria-label="Confirm New Password"
                  className="w-full h-[50px] px-4 rounded-[4px] bg-[#F5F5F5] text-[15px] text-black placeholder:text-black/45 outline-none focus:ring-1 focus:ring-black/25 transition"
                />
              </div>

              {statusMessage && (
                <p className="text-sm text-[#DB4444] font-medium">
                  {statusMessage}
                </p>
              )}

              {/* Action Buttons */}
              <div className="flex items-center justify-end gap-6 pt-2">
                <button
                  type="button"
                  onClick={handleCancel}
                  className="text-[15px] text-black hover:text-[#DB4444] transition cursor-pointer"
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  className="h-[52px] px-10 rounded-[4px] bg-[#DB4444] hover:bg-[#c93838] text-white text-[15px] font-medium transition cursor-pointer"
                >
                  Save Changes
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}