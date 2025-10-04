import { useState } from "react";
import { TablistSection } from "./sections/TablistSection";
import { ProductGridSection } from "./sections/ProductGridSection";

/**
 * Product - Main product listing screen
 * 
 * Features:
 * - Tab-based filtering (All, Baking material, Fresh Fruits, Milks & Dairies, Meats, Vegetables)
 * - Product grid display with cards
 * - Category filtering functionality
 * - Responsive grid layout
 * - Add to cart functionality
 */
export const Product = () => {
  const [activeCategory, setActiveCategory] = useState("All");

  const handleTabChange = (category) => {
    setActiveCategory(category);
  };

  return (
    <div className="flex flex-col items-center w-full px-4 py-8">
      <div className="w-full max-w-[1268px]">
        <TablistSection onTabChange={handleTabChange} />
        <ProductGridSection activeCategory={activeCategory} />
      </div>
    </div>
  );
};
