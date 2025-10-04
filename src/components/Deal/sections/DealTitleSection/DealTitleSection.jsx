const ARROW_ICON = "https://www.figma.com/api/mcp/asset/a969cd91-e9b8-4019-892b-a062d5e22905";

export default function DealTitleSection() {
  return (
    <div className="content-stretch flex items-end justify-between w-full">
      {/* Left: Title */}
      <div className="flex flex-col">
        <h2 className="font-['Quicksand',sans-serif] font-bold text-[#253d4e] text-[32px] leading-[30px]">
          Deals Of The Day
        </h2>
      </div>

      {/* Right: All Deals Link */}
      <div className="flex items-center gap-1 cursor-pointer hover:opacity-80 transition-opacity">
        <span className="font-['Lato',sans-serif] text-[#3bb77e] text-[16px] leading-[26px]">
          All Deals
        </span>
        <div className="flex items-center justify-center w-[12px] h-[12px] scale-y-[-100%]">
          <img alt="arrow" className="block max-w-none size-full" src={ARROW_ICON} />
        </div>
      </div>
    </div>
  );
}
