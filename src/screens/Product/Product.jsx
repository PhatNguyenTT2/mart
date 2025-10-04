import { TablistSection } from "./sections/TablistSection";

/**
 * Product - Main product listing screen
 * 
 * Features:
 * - Tab-based filtering (All, Baking material, Fresh Fruits, Milks & Dairies, Meats, Vegetables)
 * - Product grid display (to be implemented)
 * - Category filtering functionality
 */
export const Product = () => {
  return (
    <div className="flex flex-col items-center w-full px-4 py-8">
      <div className="w-full max-w-[1268px]">
        <TablistSection />
        {/* Product grid will be added here */}
      </div>
    </div>
  );
};
