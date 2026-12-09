import Breadcrumb from "@/components/Breadcrumb";
import Services from "@/components/Services";
import { Circle } from "@/components/Icons";

const stats = [["🏬", "10.5k", "Sallers active our site"], ["💲", "33k", "Mopnthly Produduct Sale"], ["🛍️", "45.5k", "Customer active in our site"], ["💰", "25k", "Anual gross sale in our site"]];
const team = [["Tom Cruise", "Founder & Chairman", "👨"], ["Emma Watson", "Managing Director", "👩"], ["Will Smith", "Product Designer", "🧑‍💼"]];

export default function About() {
  return (
    <div>
      <div className="wrap"><Breadcrumb items={[{ label: "Home", href: "/" }, { label: "About" }]} /></div>
      <section className="wrap grid lg:grid-cols-2 gap-12 items-center">
        <div>
          <h1 className="text-5xl font-semibold tracking-wider mb-10">Our Story</h1>
          <p className="mb-6 text-[15px] leading-7">Launced in 2015, Exclusive is South Asia’s premier online shopping makterplace with an active presense in Bangladesh. Supported by wide range of tailored marketing, data and service solutions, Exclusive has 10,500 sallers and 300 brands and serves 3 millioons customers across the region.</p>
          <p className="text-[15px] leading-7">Exclusive has more than 1 Million products to offer, growing at a very fast. Exclusive offers a diverse assotment in categories ranging from consumer.</p>
        </div>
        <div className="bg-pink-500 rounded-l h-[520px] flex items-center justify-center text-[10rem] lg:-mr-[calc((100vw-1170px)/2)]">🛍️</div>
      </section>
      <section className="wrap grid grid-cols-2 lg:grid-cols-4 gap-8 mt-32">
        {stats.map(([i, n, l], k) => (
          <div key={n} className={`rounded border py-8 flex flex-col items-center gap-3 transition hover:bg-brand hover:text-white ${k === 1 ? "bg-brand text-white shadow-lg" : "border-black/30"}`}>
            <Circle dark={k !== 1}>{i}</Circle><b className="text-3xl">{n}</b><span className="text-sm">{l}</span>
          </div>
        ))}
      </section>
      <section className="wrap grid md:grid-cols-3 gap-8 mt-32">
        {team.map(([n, r, e]) => (
          <div key={n}>
            <div className="bg-soft rounded h-[430px] flex items-end justify-center text-[10rem]">{e}</div>
            <h3 className="text-3xl mt-6 tracking-wide">{n}</h3><p className="text-sm mt-1">{r}</p>
            <div className="flex gap-4 mt-3">🐦 ◎ in</div>
          </div>
        ))}
      </section>
      <div className="flex justify-center gap-3 mt-10">{[0, 1, 2, 3, 4].map((i) => <span key={i} className={`w-3 h-3 rounded-full ${i === 2 ? "bg-brand ring-2 ring-black/20" : "bg-black/30"}`} />)}</div>
      <Services />
    </div>
  );
}
