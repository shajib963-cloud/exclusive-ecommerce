export default function SectionTitle({ tag, title, children }) {
  return (
    <div className="flex items-end justify-between mb-10 gap-4">
      <div>
        <div className="flex items-center gap-4 mb-5"><span className="w-5 h-10 bg-brand rounded" /><span className="text-brand font-semibold">{tag}</span></div>
        <h2 className="text-3xl md:text-4xl font-semibold tracking-wider">{title}</h2>
      </div>
      {children}
    </div>
  );
}
export const ArrowBtns = () => (<div className="flex gap-2"><button className="w-11 h-11 rounded-full bg-soft">←</button><button className="w-11 h-11 rounded-full bg-soft">→</button></div>);
