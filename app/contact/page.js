"use client";
import { useState } from "react";
import Breadcrumb from "@/components/Breadcrumb";

export default function Contact() {
  const [sent, setSent] = useState(false);
  return (
    <div className="wrap pb-24">
      <Breadcrumb items={[{ label: "Home", href: "/" }, { label: "Contact" }]} />
      <div className="grid lg:grid-cols-[340px_1fr] gap-8">
        <div className="shadow-[0_1px_13px_rgba(0,0,0,0.1)] rounded p-8 flex flex-col gap-8">
          <div className="flex flex-col gap-5 pb-8 border-b border-black/50">
            <h3 className="flex items-center gap-4 font-medium"><span className="w-10 h-10 rounded-full bg-brand text-white flex items-center justify-center">📞</span>Call To Us</h3>
            <p className="text-sm">We are available 24/7, 7 days a week.</p><p className="text-sm">Phone: +8801611112222</p>
          </div>
          <div className="flex flex-col gap-5">
            <h3 className="flex items-center gap-4 font-medium"><span className="w-10 h-10 rounded-full bg-brand text-white flex items-center justify-center">✉️</span>Write To US</h3>
            <p className="text-sm">Fill out our form and we will contact you within 24 hours.</p>
            <p className="text-sm">Emails: customer@exclusive.com</p><p className="text-sm">Emails: support@exclusive.com</p>
          </div>
        </div>
        <form onSubmit={(e) => { e.preventDefault(); setSent(true); }} className="shadow-[0_1px_13px_rgba(0,0,0,0.1)] rounded p-8 flex flex-col gap-6">
          <div className="grid md:grid-cols-3 gap-4">
            {["Your Name", "Your Email", "Your Phone"].map((p) => <input key={p} required placeholder={`${p} *`} className="input-soft" />)}
          </div>
          <textarea placeholder="Your Massage" rows={8} className="input-soft resize-none" />
          <div className="flex items-center justify-end gap-6">{sent && <span className="text-green-600 text-sm">Message sent!</span>}<button className="btn-red">Send Massage</button></div>
        </form>
      </div>
    </div>
  );
}
