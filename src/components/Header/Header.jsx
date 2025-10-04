import React from "react";
import { HeaderSection } from "./sections/HeaderSection";
import { NavigationSection } from "./sections/NavigationSection";
import { SearchBarSection } from "./sections/SearchBarSection";

export const Header = () => {
  return (
    <div
      className="flex flex-col items-center gap-[30px] relative"
      data-model-id="6649:7464"
    >
      <NavigationSection />
      <SearchBarSection />
      <HeaderSection />
    </div>
  );
};
