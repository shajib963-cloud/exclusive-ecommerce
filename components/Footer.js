import Link from "next/link";
import { Send } from "./Icons";

const Col = ({ title, children }) => (<div className="flex flex-col gap-4"><h4 className="text-xl font-medium mb-2">{title}</h4>{children}</div>);

export default function Footer() {
  return (
    <footer className="bg-black text-white mt-20">
      <div className="wrap grid gap-10 pt-20 pb-16 md:grid-cols-[1.2fr_1.2fr_1fr_1fr_1.3fr]">
        <Col title="Exclusive">
          <h5 className="text-xl">Subscribe</h5>
          <p>Get 10% off your first order</p>
          <div className="flex items-center border border-white rounded px-4 py-3 max-w-[217px]">
            <input placeholder="Enter your email" className="bg-transparent outline-none text-sm w-full placeholder:text-white/50" />
            <Send s={22} />
          </div>
        </Col>
        <Col title="Support">
          <p>111 Bijoy sarani, Dhaka,<br />DH 1515, Bangladesh.</p>
          <p>exclusive@gmail.com</p>
          <p>+88015-88888-9999</p>
        </Col>
        <Col title="Account">
          <Link href="/account">My Account</Link>
          <Link href="/login">Login / Register</Link>
          <Link href="/cart">Cart</Link>
          <Link href="/wishlist">Wishlist</Link>
          <Link href="/shop">Shop</Link>
        </Col>
        <Col title="Quick Link">
          <Link href="#">Privacy Policy</Link>
          <Link href="#">Terms Of Use</Link>
          <Link href="#">FAQ</Link>
          <Link href="/contact">Contact</Link>
        </Col>
        <Col title="Download App">
          <p className="text-xs text-white/70 -mt-2">Save $3 with App New User Only</p>
          <div className="flex gap-2">
            <div className="w-20 h-20 bg-white p-1"><div className="w-full h-full" style={{ background: "repeating-conic-gradient(#000 0 25%, #fff 0 50%) 0 0/8px 8px" }} /></div>
            <div className="flex flex-col gap-2 text-xs">
              <span className="border border-white/60 rounded px-3 py-2">▶ Google Play</span>
              <span className="border border-white/60 rounded px-3 py-2"> App Store</span>
            </div>
          </div>
          <div className="flex gap-6 text-lg mt-2"><span>f</span><span>🐦</span><span>◎</span><span>in</span></div>
        </Col>
      </div>
      <div className="border-t border-white/20 py-4 text-center text-white/30 text-sm">© Copyright Rimel 2022. All right reserved</div>
    </footer>
  );
}
