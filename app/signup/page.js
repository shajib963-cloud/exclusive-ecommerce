"use client";
import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useDispatch } from "react-redux";
import AuthShell from "@/components/AuthShell";
import { login } from "@/store";

export default function Signup() {
  const router = useRouter(); const dispatch = useDispatch();
  const [f, setF] = useState({ name: "", id: "", pw: "" });
  const set = (k) => (e) => setF({ ...f, [k]: e.target.value });
  const submit = (e) => { e.preventDefault(); const [first, ...r] = f.name.split(" "); dispatch(login({ first, last: r.join(" "), email: f.id })); router.push("/"); };
  return (
    <AuthShell>
      <form onSubmit={submit} className="flex flex-col gap-8">
        <div><h1 className="text-4xl font-medium tracking-wider mb-6">Create an account</h1><p>Enter your details below</p></div>
        <input required value={f.name} onChange={set("name")} placeholder="Name" className="input-line" />
        <input required value={f.id} onChange={set("id")} placeholder="Email or Phone Number" className="input-line" />
        <input required type="password" value={f.pw} onChange={set("pw")} placeholder="Password" className="input-line" />
        <button className="btn-red w-full">Create Account</button>
        <button type="button" className="border border-black/40 rounded py-4 flex items-center justify-center gap-3"><b className="text-blue-600">G</b> Sign up with Google</button>
        <p className="text-center text-black/70">Already have account? <Link href="/login" className="text-black underline underline-offset-8 ml-3">Log in</Link></p>
      </form>
    </AuthShell>
  );
}
