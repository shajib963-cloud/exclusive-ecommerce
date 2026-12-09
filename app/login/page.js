"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { useDispatch } from "react-redux";
import AuthShell from "@/components/AuthShell";
import { login } from "@/store";

export default function Login() {
  const router = useRouter(); const dispatch = useDispatch();
  const [id, setId] = useState(""); const [pw, setPw] = useState("");
  const submit = (e) => { e.preventDefault(); dispatch(login({ first: "Md", last: "Rimel", email: id })); router.push("/"); };
  return (
    <AuthShell>
      <form onSubmit={submit} className="flex flex-col gap-10">
        <div><h1 className="text-4xl font-medium tracking-wider mb-6">Log in to Exclusive</h1><p>Enter your details below</p></div>
        <input required value={id} onChange={(e) => setId(e.target.value)} placeholder="Email or Phone Number" className="input-line" />
        <input required type="password" value={pw} onChange={(e) => setPw(e.target.value)} placeholder="Password" className="input-line" />
        <div className="flex items-center justify-between"><button className="btn-red !px-12">Log In</button><a href="#" className="text-brand">Forget Password?</a></div>
      </form>
    </AuthShell>
  );
}
