// Product image. Uses src when given, otherwise falls back to emoji.
export default function Img({ emoji = "📦", src, className = "" }) {
  if (src) return <img src={src} alt="" className={`object-contain ${className}`} />;
  return <div className={`flex items-center justify-center select-none ${className}`} style={{ fontSize: "4rem" }}>{emoji}</div>;
}
