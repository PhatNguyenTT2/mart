import { useState } from "react";

// Product images extracted from Figma design
const PRODUCT_IMAGES = {
  1: "https://www.figma.com/api/mcp/asset/0c995e0e-5422-4f78-8811-4bedf5e98433", // Seeds of Change Organic Red Rice
  2: "https://www.figma.com/api/mcp/asset/cf8b1c79-f3fa-4d54-b8d5-09c91ad96992", // All Natural Style Chicken Meatballs
  3: "https://www.figma.com/api/mcp/asset/5d070664-bc86-4eb3-8f00-39e11d83bdba", // Angie's Sweet & Salty Kettle Corn
  4: "https://www.figma.com/api/mcp/asset/38f1291e-0655-4669-92a7-f26025c7b0a4", // Foster Farms Takeout Crispy Classic
  5: "https://www.figma.com/api/mcp/asset/1784331e-c6f3-477d-84ed-9af4dcdafed6", // Blue Almonds Lightly Salted Vegetables
  6: "https://www.figma.com/api/mcp/asset/392f63cb-d79e-4d4f-9bbb-553671bf7c84", // Chobani Complete Vanilla Greek Yogurt
  7: "https://www.figma.com/api/mcp/asset/c0cd52fc-afbd-4fec-92f5-f4fc4be35096", // Canada Dry Ginger Ale – 2 L Bottle
  8: "https://www.figma.com/api/mcp/asset/81dd1fd3-63d5-4bbc-8ea6-876ac442bb34", // Encore Seafoods Stuffed Alaskan
  9: "https://www.figma.com/api/mcp/asset/27ef38eb-c8bf-416e-b46c-b09eb0b56080", // Gorton's Beer Battered Fish Fillets
  10: "https://www.figma.com/api/mcp/asset/1136d3d6-8327-47f2-b8fa-2da8f9afa825", // Haagen Caramel Cone Ice Cream Boxed
  11: "https://www.figma.com/api/mcp/asset/dfee1f73-b070-4898-bd8d-e2fa454c3b5d", // Frozen vegetables broccoli, spinach
  12: "https://www.figma.com/api/mcp/asset/ba0cd317-3129-4ad2-ac6f-49a67075b92d", // Frozen fruit strawberry, berries
  13: "https://www.figma.com/api/mcp/asset/d3059143-78ad-4b03-9746-d4f6a84817fa", // Extra virgin olive oil, canola oil, nonfat
  14: "https://www.figma.com/api/mcp/asset/6605c5f3-6bbc-4cc2-bd33-9b7d969a480a", // Pre-portioned, low-fat ice cream yogurt
  15: "https://www.figma.com/api/mcp/asset/1c1c7616-72a4-4bc5-97ce-113b44013604", // Dried fruit: apricots, figs, prunes
};

export const ProductGridSection = ({ activeCategory = "All" }) => {
  const [hoveredProduct, setHoveredProduct] = useState(null);

  // Product data - In a real app, this would come from an API
  // Images: Using Unsplash as temporary placeholder until Figma assets are extracted
  const products = [
    {
      id: 1,
      name: "Seeds of Change Organic Quinoa, Brown",
      category: "Baking material",
      image: PRODUCT_IMAGES[1],
      price: 28.85,
      originalPrice: 32.8,
      rating: 4.0,
      vendor: "NestFood",
    },
    {
      id: 2,
      name: "All Natural Italian-Style Chicken Meatballs",
      category: "Meats",
      image: PRODUCT_IMAGES[2],
      price: 52.85,
      originalPrice: 55.8,
      rating: 4.0,
      vendor: "Stouffer",
    },
    {
      id: 3,
      name: "Angie's Boomchickapop Sweet & Salty",
      category: "Baking material",
      image: PRODUCT_IMAGES[3],
      price: 48.85,
      originalPrice: 52.8,
      rating: 4.0,
      vendor: "StarKist",
    },
    {
      id: 4,
      name: "Foster Farms Takeout Crispy Classic",
      category: "Meats",
      image: PRODUCT_IMAGES[4],
      price: 17.85,
      originalPrice: 19.8,
      rating: 4.0,
      vendor: "NestFood",
    },
    {
      id: 5,
      name: "Blue Diamond Almonds Lightly Salted",
      category: "Baking material",
      image: PRODUCT_IMAGES[5],
      price: 23.85,
      originalPrice: 25.8,
      rating: 4.0,
      vendor: "NestFood",
    },
    {
      id: 6,
      name: "Chobani Complete Vanilla Greek Yogurt",
      category: "Milks & Dairies",
      image: PRODUCT_IMAGES[6],
      price: 54.85,
      originalPrice: 59.8,
      rating: 4.0,
      vendor: "NestFood",
    },
    {
      id: 7,
      name: "Canada Dry Ginger Ale – 2 L Bottle",
      category: "Baking material",
      image: PRODUCT_IMAGES[7],
      price: 32.85,
      originalPrice: 33.8,
      rating: 4.0,
      vendor: "NestFood",
    },
    {
      id: 8,
      name: "Encore Seafoods Stuffed Alaskan Salmon",
      category: "Meats",
      image: PRODUCT_IMAGES[8],
      price: 35.85,
      originalPrice: 37.8,
      rating: 4.0,
      vendor: "NestFood",
    },
    {
      id: 9,
      name: "Gorton's Beer Battered Fish Fillets",
      category: "Meats",
      image: PRODUCT_IMAGES[9],
      price: 23.85,
      originalPrice: 25.8,
      rating: 4.0,
      vendor: "Old El Paso",
    },
    {
      id: 10,
      name: "Haagen-Dazs Caramel Cone Ice Cream",
      category: "Milks & Dairies",
      image: PRODUCT_IMAGES[10],
      price: 22.85,
      originalPrice: 24.8,
      rating: 4.0,
      vendor: "Tyson",
    },
    {
      id: 11,
      name: "Fresh Organic Broccoli Crowns",
      category: "Vegetables",
      image: PRODUCT_IMAGES[11],
      price: 15.85,
      originalPrice: 17.8,
      rating: 4.0,
      vendor: "NestFood",
    },
    {
      id: 12,
      name: "Fresh Organic Strawberries",
      category: "Fresh Fruits",
      image: PRODUCT_IMAGES[12],
      price: 28.85,
      originalPrice: 32.8,
      rating: 4.0,
      vendor: "NestFood",
    },
    {
      id: 13,
      name: "Fresh Organic Bananas",
      category: "Fresh Fruits",
      image: PRODUCT_IMAGES[13],
      price: 12.85,
      originalPrice: 15.8,
      rating: 4.0,
      vendor: "NestFood",
    },
    {
      id: 14,
      name: "Fresh Organic Carrots",
      category: "Vegetables",
      image: PRODUCT_IMAGES[14],
      price: 8.85,
      originalPrice: 10.8,
      rating: 4.0,
      vendor: "NestFood",
    },
    {
      id: 15,
      name: "Organic Whole Milk",
      category: "Milks & Dairies",
      image: PRODUCT_IMAGES[15],
      price: 18.85,
      originalPrice: 22.8,
      rating: 4.0,
      vendor: "NestFood",
    },
  ];

  // Filter products based on active category
  const filteredProducts = activeCategory === "All"
    ? products
    : products.filter(product => product.category === activeCategory);

  // Calculate discount percentage
  const getDiscountPercent = (price, originalPrice) => {
    return Math.round(((originalPrice - price) / originalPrice) * 100);
  };

  return (
    <div
      className="w-full mt-[30px]"
      role="tabpanel"
      aria-label={`${activeCategory} products`}
    >
      {/* Product Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-[20px]">
        {filteredProducts.map((product) => {
          const discount = getDiscountPercent(product.price, product.originalPrice);
          const isHovered = hoveredProduct === product.id;

          return (
            <div
              key={product.id}
              className="flex flex-col bg-white border border-[#ececec] rounded-[15px] p-[20px] transition-all duration-300 hover:shadow-lg hover:border-[#3bb77e] cursor-pointer relative group"
              onMouseEnter={() => setHoveredProduct(product.id)}
              onMouseLeave={() => setHoveredProduct(null)}
            >
              {/* Discount Badge */}
              {discount > 0 && (
                <div className="absolute top-[20px] left-[20px] bg-[#f74b81] text-white text-[12px] font-bold px-[8px] py-[4px] rounded-[4px] z-10">
                  {discount}% Off
                </div>
              )}

              {/* Product Image */}
              <div className="relative w-full h-[200px] mb-[15px] flex items-center justify-center overflow-hidden">
                <img
                  src={product.image}
                  alt={product.name}
                  className="max-w-full max-h-full object-contain transition-transform duration-300 group-hover:scale-110"
                  loading="lazy"
                />
              </div>

              {/* Category Badge */}
              <div className="mb-[10px]">
                <span className="text-[12px] text-[#adadad] font-['Lato',sans-serif]">
                  {product.category}
                </span>
              </div>

              {/* Product Name */}
              <h3 className="text-[16px] font-bold text-[#253d4e] font-['Quicksand',sans-serif] leading-[24px] mb-[10px] min-h-[48px] line-clamp-2">
                {product.name}
              </h3>

              {/* Rating */}
              <div className="flex items-center gap-[5px] mb-[15px]">
                {[...Array(5)].map((_, index) => (
                  <svg
                    key={index}
                    width="14"
                    height="14"
                    viewBox="0 0 14 14"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      d="M7 0L8.5716 5.08359H13.6574L9.5429 8.08282L11.1145 13.1664L7 10.1672L2.8855 13.1664L4.4571 8.08282L0.342604 5.08359H5.4284L7 0Z"
                      fill={index < Math.floor(product.rating) ? "#FDC040" : "#E0E0E0"}
                    />
                  </svg>
                ))}
                <span className="text-[14px] text-[#b6b6b6] font-['Lato',sans-serif]">
                  ({product.rating})
                </span>
              </div>

              {/* Vendor */}
              <div className="mb-[15px]">
                <span className="text-[14px] text-[#adadad] font-['Lato',sans-serif]">
                  By <span className="text-[#3bb77e]">{product.vendor}</span>
                </span>
              </div>

              {/* Price and Add to Cart */}
              <div className="flex items-center justify-between mt-auto">
                <div className="flex flex-col">
                  <div className="flex items-center gap-[8px]">
                    <span className="text-[18px] font-bold text-[#3bb77e] font-['Quicksand',sans-serif]">
                      ${product.price.toFixed(2)}
                    </span>
                    <span className="text-[14px] text-[#adadad] line-through font-['Lato',sans-serif]">
                      ${product.originalPrice.toFixed(2)}
                    </span>
                  </div>
                </div>

                {/* Add to Cart Button */}
                <button
                  className={`flex items-center justify-center w-[36px] h-[36px] rounded-[4px] transition-all duration-300 ${isHovered
                    ? "bg-[#3bb77e] text-white"
                    : "bg-[#def9ec] text-[#3bb77e]"
                    }`}
                  aria-label={`Add ${product.name} to cart`}
                  onClick={(e) => {
                    e.stopPropagation();
                    console.log(`Added ${product.name} to cart`);
                  }}
                >
                  <svg
                    width="16"
                    height="16"
                    viewBox="0 0 16 16"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      d="M4.66667 4.66667V2.66667C4.66667 1.93333 5.26667 1.33333 6 1.33333H10C10.7333 1.33333 11.3333 1.93333 11.3333 2.66667V4.66667M2 4.66667H14M12.6667 4.66667V13.3333C12.6667 14.0667 12.0667 14.6667 11.3333 14.6667H4.66667C3.93333 14.6667 3.33333 14.0667 3.33333 13.3333V4.66667H12.6667Z"
                      stroke="currentColor"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </button>
              </div>
            </div>
          );
        })}
      </div>

      {/* Empty State */}
      {filteredProducts.length === 0 && (
        <div className="flex flex-col items-center justify-center py-[80px] text-center">
          <div className="text-[48px] mb-[20px]">🔍</div>
          <h3 className="text-[24px] font-bold text-[#253d4e] mb-[10px] font-['Quicksand',sans-serif]">
            No products found
          </h3>
          <p className="text-[16px] text-[#7e7e7e] font-['Lato',sans-serif]">
            We couldn't find any products in the "{activeCategory}" category.
          </p>
        </div>
      )}
    </div>
  );
};


