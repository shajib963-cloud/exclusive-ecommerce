"use client";
import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import Breadcrumb from "@/components/Breadcrumb";
import { updateUser } from "@/store";

export default function Account() {
  const dispatch = useDispatch();
  const user = useSelector((s) => s.auth.user) || { first: "Md", last: "Rimel", email: "rimel1111@gmail.com", address: "Kingston, 5236, United State" };
  const [f, setF] = useState({ first: user.first || "Md", last: user.last || "Rimel", email: user.email, address: user.address || "Kingston, 5236, United State", cur: "", np: "", cp: "" });
  const [msg, setMsg] = useState("");
  const set = (k) => (e) => setF({ ...f, [k]: e.target.value });
  const save = () => {
    if (f.np && f.np !== f.cp) return setMsg("Passwords do not match");
    dispatch(updateUser({ first: f.first, last: f.last, email: f.email, address: f.address })); setMsg("Profile updated!");
  };
  const side = [["Manage My Account", ["My Profile", "Address Book", "My Payment Options"]], ["My Orders", ["My Returns", "My Cancellations"]], ["My WishList", []]];
  return (
    <div className="wrap pb-24">
      <div className="flex justify-between items-center"><Breadcrumb items={[{ label: "Home", href: "/" }, { label: "My Account" }]} /><p className="text-sm">Welcome! <span className="text-brand">{f.first} {f.last}</span></p></div>
      <div className="grid md:grid-cols-[260px_1fr] gap-10 mt-6">
        <aside className="flex flex-col gap-6">
          {side.map(([h, l]) => (<div key={h}><h4 className="font-medium mb-4">{h}</h4><ul className="pl-9 flex flex-col gap-3 text-black/50">{l.map((x, i) => <li key={x} className={h === "Manage My Account" && i === 0 ? "text-brand" : ""}>{x}</li>)}</ul></div>))}
        </aside>
        <div className="shadow-[0_1px_13px_rgba(0,0,0,0.1)] rounded p-8 md:p-20">
          <h2 className="text-xl font-medium text-brand mb-4">Edit Your Profile</h2>
          <div className="grid md:grid-cols-2 gap-x-12 gap-y-5">
            <L t="First Name"><input className="input-soft" value={f.first} onChange={set("first")} /></L>
            <L t="Last Name"><input className="input-soft" value={f.last} onChange={set("last")} /></L>
            <L t="Email"><input className="input-soft" value={f.email} onChange={set("email")} /></L>
            <L t="Address"><input className="input-soft" value={f.address} onChange={set("address")} /></L>
          </div>
          <div className="mt-6 flex flex-col gap-4">
            <span>Password Changes</span>
            <input type="password" placeholder="Current Passwod" className="input-soft" value={f.cur} onChange={set("cur")} />
            <input type="password" placeholder="New Passwod" className="input-soft" value={f.np} onChange={set("np")} />
            <input type="password" placeholder="Confirm New Passwod" className="input-soft" value={f.cp} onChange={set("cp")} />
          </div>
          {msg && <p className="mt-4 text-sm text-brand">{msg}</p>}
          <div className="flex justify-end items-center gap-8 mt-8">
            <button onClick={() => setF({ ...f, cur: "", np: "", cp: "" })}>Cancel</button>
            <button onClick={save} className="btn-red">Save Changes</button>
          </div>
        </div>
      </div>
    </div>
  );
}
const L = ({ t, children }) => <label className="flex flex-col gap-2">{t}{children}</label>;
