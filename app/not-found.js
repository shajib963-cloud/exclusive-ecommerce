import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
export default function NotFound() {
  return (
    <div className="wrap pb-32">
      <Breadcrumb items={[{ label: "Home", href: "/" }, { label: "404 Error" }]} />
      <div className="text-center mt-24 flex flex-col items-center gap-10">
        <h1 className="text-6xl md:text-[110px] font-medium tracking-wider leading-tight">404 Not Found</h1>
        <p>Your visited page not found. You may go home page.</p>
        <Link href="/" className="btn-red mt-6">Back to home page</Link>
      </div>
    </div>
  );
}
