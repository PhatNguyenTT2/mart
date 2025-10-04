import React from "react";

export const HeroTitleSection = () => {
  return (
    <div
      className="flex flex-col items-start pb-[40px] pt-0 px-0 relative w-full"
      data-name="Title Margin"
    >
      <div
        className="flex flex-col items-center relative w-full"
        data-name="Title Container"
      >
        <div
          className="flex flex-col font-['Quicksand',sans-serif] font-bold justify-center leading-[72px] relative text-[#253d4e] text-[72px] text-center w-full"
          role="heading"
          aria-level="1"
        >
          <p className="mb-0">Fresh Vegetables</p>
          <p>Big discount</p>
        </div>
      </div>
    </div>
  );
};
