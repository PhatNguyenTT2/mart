import { ProductSection } from './sections/ProductSection';

const TOP_SELLING = [
  {
    name: "All Natural Style Chicken\nMeatballs",
    image: "https://www.figma.com/api/mcp/asset/2fe247d8-76a6-4c6f-8752-c05c79f483f2",
    price: 52.85,
    originalPrice: 55.80,
    rating: 3
  },
  {
    name: "Angie's Sweet & Salty Kettle\nCorn",
    image: "https://www.figma.com/api/mcp/asset/21ede950-76f3-4cae-987a-290c21f7e58d",
    price: 48.85,
    originalPrice: 52.80,
    rating: 4
  },
  {
    name: "Gorton's Beer Battered Fish\nFillets",
    image: "https://www.figma.com/api/mcp/asset/d2b02388-3f92-46ac-84b1-3cc2d122a2c6",
    price: 23.85,
    originalPrice: 25.80,
    rating: 0
  }
];

const TRENDING_PRODUCTS = [
  {
    name: "Seeds of Change Organic\nWatermelon",
    image: "https://www.figma.com/api/mcp/asset/21a7d423-c48a-4b82-a7d7-9431ef2c2e88",
    price: 61.50,
    originalPrice: 66.00,
    rating: 2
  },
  {
    name: "Frozen vegetables broccoli,\nspinach",
    image: "https://www.figma.com/api/mcp/asset/fdcc7a64-d639-4c33-8dfc-c7243378610f",
    price: 71.00,
    originalPrice: 75.00,
    rating: 3
  },
  {
    name: "Gorton's Beer Battered Fish\nFillets",
    image: "https://www.figma.com/api/mcp/asset/d2b02388-3f92-46ac-84b1-3cc2d122a2c6",
    price: 23.85,
    originalPrice: 25.80,
    rating: 0
  }
];

const RECENTLY_ADDED = [
  {
    name: "Seeds of Change Organic Red\nRice",
    image: "https://www.figma.com/api/mcp/asset/7ed6d7c9-666a-4628-8f97-794f13a6d30d",
    price: 28.85,
    originalPrice: 32.80,
    rating: 2
  },
  {
    name: "All Natural Style Chicken\nMeatballs",
    image: "https://www.figma.com/api/mcp/asset/2fe247d8-76a6-4c6f-8752-c05c79f483f2",
    price: 52.85,
    originalPrice: 55.80,
    rating: 5
  },
  {
    name: "Angie's Sweet & Salty Kettle\nCorn",
    image: "https://www.figma.com/api/mcp/asset/21ede950-76f3-4cae-987a-290c21f7e58d",
    price: 48.85,
    originalPrice: 52.80,
    rating: 4
  }
];

const TOP_RATED = [
  {
    name: "Blue Almonds Lightly Salted\nVegetables",
    image: "https://www.figma.com/api/mcp/asset/4cc94803-e634-4ed7-8031-1bb0f9166199",
    price: 23.85,
    originalPrice: 25.80,
    rating: 5
  },
  {
    name: "Organic Cage Grade A Large\nEggs",
    image: "https://www.figma.com/api/mcp/asset/ecc0f638-9fd4-4023-aa01-21de45a92fc4",
    price: 21.00,
    originalPrice: 24.00,
    rating: 5
  },
  {
    name: "All Natural Style Chicken\nMeatballs",
    image: "https://www.figma.com/api/mcp/asset/2fe247d8-76a6-4c6f-8752-c05c79f483f2",
    price: 52.85,
    originalPrice: 55.80,
    rating: 5
  }
];

export default function SpecialProduct() {
  return (
    <div className="w-full max-w-[1440px] mx-auto px-8 py-8">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <ProductSection title="Top Selling" products={TOP_SELLING} />
        <ProductSection title="Trending Products" products={TRENDING_PRODUCTS} />
        <ProductSection title="Recently added" products={RECENTLY_ADDED} />
        <ProductSection title="Top Rated" products={TOP_RATED} />
      </div>
    </div>
  );
}
