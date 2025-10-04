import React, { useState } from "react";
import { HeroTitleSection } from "./sections/HeroTitleSection";
import { NewsletterSection } from "./sections/NewsletterSection";
import { HeroSelectionSection } from "./sections/HeroSelectionSection";

// Background image URLs from Figma
// Download these images to src/assets/ following instructions in src/assets/HERO_IMAGES.md
const SLIDE_BACKGROUNDS = [
  "https://www.figma.com/api/mcp/asset/557891e2-5cc4-4efa-9094-0b2f555c73c2", // Slide 1: Vegetables and nuts
  "https://www.figma.com/api/mcp/asset/71f60e08-080e-4174-911e-c612e4144c95", // Slide 2: Fresh vegetables
];

export const Hero = () => {
  const [currentSlide, setCurrentSlide] = useState(0);

  const handleSlideChange = (index) => {
    setCurrentSlide(index);
  };

  return (
    <section
      className="flex flex-col items-start justify-between min-h-[538px] px-[100px] py-[98.5px] relative w-full transition-all duration-500"
      style={{
        backgroundImage: `url('${SLIDE_BACKGROUNDS[currentSlide]}')`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
      }}
      data-name="Hero"
      aria-label="Hero section"
    >
      {/* Slide content - Only show title and newsletter on slide 2 */}
      <div className="flex flex-col items-start w-full">
        {currentSlide === 1 && (
          <>
            <HeroTitleSection />
            <NewsletterSection />
          </>
        )}
        {currentSlide === 0 && (
          <>
            <HeroTitleSection />
            <NewsletterSection />
          </>
        )}
      </div>

      {/* Carousel indicators */}
      <div className="flex items-center justify-center w-full">
        <HeroSelectionSection
          totalSlides={SLIDE_BACKGROUNDS.length}
          currentSlide={currentSlide}
          onSlideChange={handleSlideChange}
        />
      </div>
    </section>
  );
};
