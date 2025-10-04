export const HeroSelectionSection = ({ totalSlides = 2, currentSlide = 0, onSlideChange }) => {
  return (
    <div className="flex items-center justify-center gap-[8px] pb-[6px] pt-[5px]">
      {Array.from({ length: totalSlides }).map((_, index) => (
        <button
          key={index}
          onClick={() => onSlideChange?.(index)}
          className={`size-[15px] rounded-[30px] transition-all ${index === currentSlide
              ? "bg-[#3bb77e] border border-[#3bb77e]"
              : "border border-[#253d4e] bg-transparent"
            }`}
          aria-label={`Go to slide ${index + 1}`}
          aria-current={index === currentSlide ? "true" : "false"}
        />
      ))}
    </div>
  );
};
