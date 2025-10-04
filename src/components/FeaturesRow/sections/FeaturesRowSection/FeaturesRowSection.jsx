const FEATURES = [
  {
    icon: "https://www.figma.com/api/mcp/asset/2d17444d-e324-4ef8-bedb-61be5a85b58c",
    title: "Best prices & offers",
    description: "Orders $50 or more"
  },
  {
    icon: "https://www.figma.com/api/mcp/asset/0dc50179-cfe8-4b34-a060-368890a69285",
    title: "Free delivery",
    description: "24/7 amazing services"
  },
  {
    icon: "https://www.figma.com/api/mcp/asset/514ea521-e13c-40bb-901f-7e7177463206",
    title: "Great daily deal",
    description: "When you sign up"
  },
  {
    icon: "https://www.figma.com/api/mcp/asset/c7c8365c-1f7a-465d-a06a-259479be1b09",
    title: "Wide assortment",
    description: "Mega Discounts"
  },
  {
    icon: "https://www.figma.com/api/mcp/asset/d23251cc-005c-4213-856d-e7fc58bb4155",
    title: "Easy returns",
    description: "Within 30 days"
  }
];

export default function FeaturesRowSection() {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-5">
      {FEATURES.map((feature, index) => (
        <div key={index} className="bg-[#f4f6fa] rounded-[10px] p-5 flex items-center gap-5">
          {/* Icon */}
          <div className="flex-shrink-0 w-[60px] h-[60px]">
            <img
              src={feature.icon}
              alt={feature.title}
              className="w-full h-full object-contain"
            />
          </div>

          {/* Text Content */}
          <div className="flex flex-col gap-[5px]">
            <h4 className="font-['Quicksand',sans-serif] font-semibold text-[#242424] text-[14px] leading-[17px]">
              {feature.title}
            </h4>
            <p className="font-['Lato',sans-serif] text-[#adadad] text-[12px] leading-[20px]">
              {feature.description}
            </p>
          </div>
        </div>
      ))}
    </div>
  );
}
