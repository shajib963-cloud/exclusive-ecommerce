import Link from "next/link";
export default function Breadcrumb({ items }) {
  return (
    <div className="flex gap-3 text-sm py-20 pb-10 pt-16">
      {items.map((it, i) => (
        <span key={i} className="flex gap-3">
          {it.href ? <Link href={it.href} className="text-black/50 hover:text-black">{it.label}</Link> : <span>{it.label}</span>}
          {i < items.length - 1 && <span className="text-black/50">/</span>}
        </span>
      ))}
    </div>
  );
}
