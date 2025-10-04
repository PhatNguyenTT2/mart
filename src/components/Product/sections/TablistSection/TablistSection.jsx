import { useState } from "react";

/**
 * TablistSection - Category filter tabs for products
 * 
 * Features:
 * - 6 category tabs: All, Baking material, Fresh Fruits, Milks & Dairies, Meats, Vegetables
 * - Active tab highlighting with green color (#3bb77e)
 * - Inactive tabs with dark color (#253d4e)
 * - Hover effects for better UX
 * - Click handlers for tab switching
 * 
 * Design Specs:
 * - Font: Quicksand SemiBold 16px
 * - Active color: #3bb77e
 * - Inactive color: #253d4e
 * - Border radius: 4px
 * - Line height: 24px
 * - Gap between tabs: 3.1px
 */
export const TablistSection = ({ onTabChange }) => {
  const [activeTab, setActiveTab] = useState("All");

  const tabs = [
    { id: "all", label: "All", value: "All" },
    { id: "baking", label: "Baking material", value: "Baking material" },
    { id: "fruits", label: "Fresh Fruits", value: "Fresh Fruits" },
    { id: "dairy", label: "Milks & Dairies", value: "Milks & Dairies" },
    { id: "meats", label: "Meats", value: "Meats" },
    { id: "vegetables", label: "Vegetables", value: "Vegetables" },
  ];

  const handleTabClick = (tabValue) => {
    setActiveTab(tabValue);
    onTabChange?.(tabValue);
  };

  return (
    <div className="w-full">
      {/* Popular Products Heading */}
      <div className="flex items-start justify-between w-full mb-[20px]">
        <div className="flex items-start justify-center">
          <h2 className="font-['Quicksand',sans-serif] font-bold text-[32px] leading-[30px] text-[#253d4e]">
            Popular Products
          </h2>
        </div>

        {/* Tablist */}
        <div
          className="flex items-start justify-end gap-[3.1px] px-0 py-px h-[26px]"
          role="tablist"
          aria-label="Product categories"
        >
          {tabs.map((tab) => {
            const isActive = activeTab === tab.value;

            return (
              <div
                key={tab.id}
                className="flex items-start pr-[10px]"
              >
                <button
                  className={`flex flex-col items-center justify-center pr-[10px] rounded-[4px] transition-colors cursor-pointer ${isActive ? "hover:opacity-90" : "hover:text-[#3bb77e]"
                    }`}
                  role="tab"
                  aria-selected={isActive}
                  aria-controls={`${tab.id}-panel`}
                  onClick={() => handleTabClick(tab.value)}
                >
                  <p
                    className={`font-['Quicksand',sans-serif] font-semibold text-[16px] leading-[24px] text-center whitespace-nowrap ${isActive ? "text-[#3bb77e]" : "text-[#253d4e]"
                      }`}
                  >
                    {tab.label}
                  </p>
                </button>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
