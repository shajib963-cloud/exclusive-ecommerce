export default function AuthShell({ children }) {
  return (
    <div className="grid lg:grid-cols-[1.2fr_1fr] gap-10 items-center py-14 pr-4">
      <div className="bg-[#CBE4E8] h-[420px] lg:h-[780px] rounded-r flex items-center justify-center text-[10rem] lg:text-[16rem]">📱🛒</div>
      <div className="px-4 lg:px-10 max-w-[520px] w-full">{children}</div>
    </div>
  );
}
