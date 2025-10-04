const CART_ICON = "https://www.figma.com/api/mcp/asset/d41f39a1-0df9-4c85-91e2-4fcf2082054b";

const DEAL_PRODUCTS = [
  {
    id: 1,
    name: "Organic Cage Grade A\nLarge Eggs",
    image: "https://www.figma.com/api/mcp/asset/1dc03c76-5cb7-4120-9abc-4126f3027fc0",
    vendor: "Hambger Hel",
    price: 21.00,
    originalPrice: 24.00
  },
  {
    id: 2,
    name: "Naturally Flavored\nCinnamon Vanilla",
    image: "https://www.figma.com/api/mcp/asset/6845d4e3-33be-44ec-9c78-be0f53783016",
    vendor: "Hambger Hel",
    price: 51.00,
    originalPrice: 55.00
  },
  {
    id: 3,
    name: "Seeds of Change Organic\nWatermelon",
    image: "https://www.figma.com/api/mcp/asset/584d6167-588f-4d7b-9985-5b8ec2d79404",
    vendor: "Hambger Hel",
    price: 61.50,
    originalPrice: 66.00
  },
  {
    id: 4,
    name: "Nestle Coffee Mate\nCoffee Creamer",
    image: "https://www.figma.com/api/mcp/asset/f087e5e2-006e-4458-b873-495897cf998b",
    vendor: "Totino's Pizza",
    price: 52.80,
    originalPrice: 53.80
  }
];

export default function DealProductSection() {
  return (
    <div className="w-full mt-[23px]">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {DEAL_PRODUCTS.map((product) => (
          <div key={product.id} className="flex justify-center">
            <div className="bg-white rounded-[15px] overflow-hidden w-full max-w-[299px] hover:shadow-lg transition-shadow">
              {/* Product Image */}
              <div className="relative h-[285px] rounded-[15px] overflow-hidden">
                <img
                  src={product.image}
                  alt={product.name}
                  className="absolute h-full w-[107.64%] left-[-3.82%] top-0 object-cover"
                />
              </div>

              {/* Product Info Card */}
              <div className="bg-white rounded-[10px] shadow-[5px_5px_15px_0px_rgba(0,0,0,0.05)] mx-[21px] -mt-[90px] relative z-10 p-[30px] pb-[25px]">
                {/* Product Name */}
                <div className="mb-[10.5px]">
                  <h3 className="font-['Quicksand',sans-serif] font-bold text-[#253d4e] text-[16px] leading-[19.2px]">
                    {product.name.split('\n').map((line, i) => (
                      <p key={i} className={i === 0 ? "mb-0" : ""}>{line}</p>
                    ))}
                  </h3>
                </div>

                {/* Vendor */}
                <div className="mb-[10.5px] flex items-center">
                  <span className="font-['Lato',sans-serif] text-[#b6b6b6] text-[16px] leading-[26px]">By </span>
                  <span className="font-['Lato',sans-serif] text-[#3bb77e] text-[16px] leading-[26px]">{product.vendor}</span>
                </div>

                {/* Price and Add Button */}
                <div className="flex items-center justify-between pt-[1.5px]">
                  {/* Prices */}
                  <div className="flex items-center gap-2">
                    <span className="font-['Quicksand',sans-serif] font-bold text-[#3bb77e] text-[18px] leading-[26px] underline decoration-solid">
                      ${product.price.toFixed(2)}
                    </span>
                    <span className="font-['Quicksand',sans-serif] font-semibold text-[#adadad] text-[13px] leading-[26px] line-through opacity-50">
                      ${product.originalPrice.toFixed(2)}
                    </span>
                  </div>

                  {/* Add to Cart Button */}
                  <button className="bg-[#def9ec] h-[36px] w-[76px] rounded-[4px] flex items-center justify-center gap-2 hover:bg-[#bce3c9] transition-colors">
                    <div className="w-[20px] h-[20px] flex items-center justify-center scale-y-[-100%]">
                      <img src={CART_ICON} alt="cart" className="w-[15.5px] h-[15px]" />
                    </div>
                    <span className="font-['Quicksand',sans-serif] font-bold text-[#3bb77e] text-[14px] leading-[36px] tracking-[0.5px]">
                      Add
                    </span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
