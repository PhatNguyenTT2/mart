const TAG_ICON = "https://www.figma.com/api/mcp/asset/61fdd8f4-55aa-4ae5-bc4c-5e919ac41ed2";

const TAGS = [
  "Brown",
  "Coffes",
  "Cream",
  "Hodo Foods",
  "Meats",
  "Organic",
  "Snack",
  "Vegetables"
];

export default function TagSection() {
  return (
    <div className="bg-white border border-[#ececec] border-solid box-border content-stretch flex flex-col gap-[30px] items-start p-[31px] relative rounded-[15px] w-[302px]">
      {/* Heading */}
      <div className="border-[#ececec] border-b border-l-0 border-r-0 border-solid border-t-0 box-border content-stretch flex flex-col items-start pb-[21px] pt-0 px-0 relative shrink-0 w-full">
        <div className="flex flex-col font-['Quicksand',sans-serif] font-bold justify-center leading-[0] relative shrink-0 text-[#253d4e] text-[24px] whitespace-nowrap">
          <p className="leading-[28.8px]">Product Tags</p>
        </div>
        <div className="absolute bg-[#bce3c9] bottom-px h-[2px] left-0 w-[80px]" />
      </div>

      {/* Tags Container */}
      <div className="flex flex-wrap gap-[5px] items-start relative w-full">
        {TAGS.map((tag, index) => (
          <div
            key={index}
            className="bg-white border border-[#ececec] border-solid box-border content-stretch flex items-center gap-2 pl-[31px] pr-[17px] py-[5px] rounded-[30px] hover:border-[#3bb77e] hover:shadow-sm transition-all cursor-pointer"
          >
            {/* Icon */}
            <div className="content-stretch flex flex-col h-[20px] items-start w-[12px] absolute left-[16px]">
              <div className="flex items-center justify-center relative shrink-0">
                <div className="flex-none scale-y-[-100%]">
                  <div className="h-[20px] relative w-[12px]">
                    <img alt="" className="block max-w-none size-full" src={TAG_ICON} />
                  </div>
                </div>
              </div>
            </div>

            {/* Tag Text */}
            <div className="capitalize flex flex-col font-['Quicksand',sans-serif] font-semibold justify-center leading-[0] relative shrink-0 text-[#3bb77e] text-[15px] whitespace-nowrap">
              <p className="leading-[28px]">{tag}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
