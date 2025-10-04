const ARROW_ICON = "https://www.figma.com/api/mcp/asset/f3d37880-332b-40f6-bba7-1e81a7ac97cb";

const BANNERS = [
  {
    id: 1,
    image: "https://www.figma.com/api/mcp/asset/c641567b-b901-4e11-bbf6-cb255cec65cc",
    title: "Everyday Fresh &\nClean with Our\nProducts"
  },
  {
    id: 2,
    image: "https://www.figma.com/api/mcp/asset/c686e464-9dd7-4114-a555-ce2ed21d493b",
    title: "Make your Breakfast\nHealthy and Easy"
  },
  {
    id: 3,
    image: "https://www.figma.com/api/mcp/asset/b1534d47-b17e-4f08-b5d8-38d8ed358faa",
    title: "The best Organic\nProducts Online"
  }
];

export default function BannerSection() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
      {BANNERS.map((banner) => (
        <div key={banner.id} className="relative rounded-[10px] overflow-hidden h-[303px]">
          {/* Background Image */}
          <div className="absolute inset-0">
            <img
              src={banner.image}
              alt={banner.title}
              className="w-full h-full object-cover"
            />
          </div>

          {/* Content Overlay */}
          <div className="absolute inset-0 flex flex-col justify-center px-[50px]">
            {/* Title */}
            <h3 className="font-['Quicksand',sans-serif] font-bold text-[#253d4e] text-[24px] leading-[28.8px] mb-[15px]">
              {banner.title.split('\n').map((line, i) => (
                <p key={i} className={i < banner.title.split('\n').length - 1 ? "mb-0" : ""}>{line}</p>
              ))}
            </h3>

            {/* Shop Now Button */}
            <button className="bg-[#3bb77e] rounded-[4px] px-[13px] py-[8px] flex items-center gap-1 w-fit hover:bg-[#2a9c66] transition-colors">
              <span className="font-['Quicksand',sans-serif] font-bold text-white text-[12px] leading-[15.6px] tracking-[0.5px]">
                Shop Now
              </span>
              <div className="w-[14.5px] h-[14px] flex items-center justify-center scale-y-[-100%]">
                <img src={ARROW_ICON} alt="arrow" className="w-full h-full" />
              </div>
            </button>
          </div>
        </div>
      ))}
    </div>
  );
}
