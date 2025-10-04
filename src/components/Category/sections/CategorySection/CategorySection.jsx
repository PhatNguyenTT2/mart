const CATEGORY_IMAGES = {
  bakingMaterial: "https://www.figma.com/api/mcp/asset/99a37d83-0cb8-40cb-9da2-c9a1c9eb8662",
  breadJuice: "https://www.figma.com/api/mcp/asset/0d0093d8-2061-4938-8b22-590e535dd37e",
  clothingBeauty: "https://www.figma.com/api/mcp/asset/54310325-abd2-4f17-9865-e5ae10f85217",
  dealsOfDay: "https://www.figma.com/api/mcp/asset/c280eb18-b8ad-46a3-a2e1-0ad98537db52",
  freshFruit: "https://www.figma.com/api/mcp/asset/df9e24f5-fc45-431e-a6d1-e9ff64942cb3",
  freshSeafood: "https://www.figma.com/api/mcp/asset/5229874c-d50b-4450-9683-b2a7f74bd4a8",
  milksDairies: "https://www.figma.com/api/mcp/asset/0359b432-c20d-4378-a587-d6f7e25eeda0",
  petFoodsToy: "https://www.figma.com/api/mcp/asset/78e9d36f-270d-4610-ac4f-2aeeb715d223",
  vegetables: "https://www.figma.com/api/mcp/asset/9607d328-f3e2-4f15-9eab-1852a11943cd",
  winesDrinks: "https://www.figma.com/api/mcp/asset/54984185-345f-4e22-8993-81b6a2bf3d47",
  uncategorized: "https://www.figma.com/api/mcp/asset/3637972b-a6d1-4cbf-b477-805dfad9a6cb"
};

const CATEGORIES = [
  { name: "Baking material", count: 11, icon: CATEGORY_IMAGES.bakingMaterial },
  { name: "Bread and Juice", count: 8, icon: CATEGORY_IMAGES.breadJuice },
  { name: "Clothing &\nbeauty", count: 4, icon: CATEGORY_IMAGES.clothingBeauty },
  { name: "Deals Of The\nDay", count: 4, icon: CATEGORY_IMAGES.dealsOfDay },
  { name: "Fresh Fruit", count: 10, icon: CATEGORY_IMAGES.freshFruit },
  { name: "Fresh Seafood", count: 5, icon: CATEGORY_IMAGES.freshSeafood },
  { name: "Milks and\nDairies", count: 5, icon: CATEGORY_IMAGES.milksDairies },
  { name: "Pet Foods & Toy", count: 2, icon: CATEGORY_IMAGES.petFoodsToy },
  { name: "Vegetables", count: 6, icon: CATEGORY_IMAGES.vegetables },
  { name: "Wines & Drinks", count: 4, icon: CATEGORY_IMAGES.winesDrinks },
  { name: "Uncategorized", count: 15, icon: CATEGORY_IMAGES.uncategorized }
];

export default function CategorySection() {
  return (
    <div className="bg-white border border-[#ececec] border-solid box-border content-stretch flex flex-col items-start pb-[47px] pt-[31px] px-[31px] relative rounded-[15px] w-[302px]">
      <div className="content-stretch flex flex-col gap-[30px] items-start relative shrink-0 w-full">
        {/* Heading */}
        <div className="border-[#ececec] border-b border-l-0 border-r-0 border-solid border-t-0 box-border content-stretch flex flex-col items-start pb-[21px] pt-0 px-0 relative shrink-0 w-full">
          <div className="flex flex-col font-['Quicksand',sans-serif] font-bold justify-center leading-[0] relative shrink-0 text-[#253d4e] text-[24px] whitespace-nowrap">
            <p className="leading-[28.8px]">Category</p>
          </div>
          <div className="absolute bg-[#bce3c9] bottom-px h-[2px] left-0 w-[80px]" />
        </div>

        {/* Category List */}
        <div className="content-stretch flex flex-col gap-[4px] items-start relative shrink-0 w-full">
          {CATEGORIES.map((category, index) => (
            <div key={index} className="box-border content-stretch flex flex-col items-start pb-[6px] pt-0 px-0 relative shrink-0 w-full">
              <div className="border border-[#f2f3f4] border-solid box-border content-stretch flex isolate items-center pl-[11px] pr-[68px] py-[10px] relative rounded-[5px] shrink-0 w-full hover:border-[#3bb77e] hover:shadow-sm transition-all cursor-pointer">
                {/* Icon */}
                <div className="box-border content-stretch flex flex-col items-start max-w-[45px] pl-0 pr-[15px] py-0 relative shrink-0 z-[2]">
                  <div className="max-w-[30px] relative shrink-0 size-[30px]">
                    <div className="absolute inset-0 overflow-hidden pointer-events-none">
                      <img alt={category.name} className="absolute left-0 max-w-none size-full top-0" src={category.icon} />
                    </div>
                  </div>
                </div>

                {/* Category Name */}
                <div className="content-stretch flex flex-col items-start relative shrink-0 z-[1]">
                  <div className="flex flex-col font-['Quicksand',sans-serif] font-medium justify-center leading-[24px] relative shrink-0 text-[#253d4e] text-[15px]">
                    {category.name.includes('\n') ? (
                      category.name.split('\n').map((line, i) => (
                        <p key={i} className={i === 0 ? "mb-0" : ""}>{line}</p>
                      ))
                    ) : (
                      <p className="leading-[24px] whitespace-nowrap">{category.name}</p>
                    )}
                  </div>
                </div>
              </div>

              {/* Count Badge */}
              <div className="absolute bg-[#bce3c9] content-stretch flex flex-col items-center min-w-[24px] right-[10px] rounded-[20px] size-[24px] top-[12px]">
                <div className="flex flex-col font-['Lato',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#253d4e] text-[12px] text-center whitespace-nowrap">
                  <p className="leading-[24px]">{category.count}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
