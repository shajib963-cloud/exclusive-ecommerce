import { Circle } from "./Icons";
const items = [
  {
    img: "/products/delivery.png",
    title: "FREE AND FAST DELIVERY",
    desc: "Free delivery for all orders over $140",
  },
  {
    img: "/products/support.png",
    title: "24/7 CUSTOMER SERVICE",
    desc: "Friendly 24/7 customer support",
  },
  {
    img: "/products/guarantee.png",
    title: "MONEY BACK GUARANTEE",
    desc: "We return money within 30 days",
  },
];

export default function Services() {
  return (
    <section className="wrap py-20">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-12 text-center">
        {items.map((item) => (
          <div key={item.title} className="flex flex-col items-center">
            <div className="w-20 h-20 rounded-full bg-black/15 flex items-center justify-center mb-6">
              <div className="w-14 h-14 rounded-full bg-black flex items-center justify-center overflow-hidden">
                <img
                  src={item.img}
                  alt={item.title}
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
            <h3 className="text-lg font-semibold tracking-wide mb-2">{item.title}</h3>
            <p className="text-sm text-black">{item.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}