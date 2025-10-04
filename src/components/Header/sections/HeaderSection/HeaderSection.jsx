import React from "react";

export const HeaderSection = () => {
  const navigationItems = [
    { label: "Home", hasDropdown: true },
    { label: "About", hasDropdown: false },
    { label: "Shop", hasDropdown: true },
    { label: "Mega Menu", hasDropdown: true },
    { label: "Vendors", hasDropdown: true },
    { label: "Blog", hasDropdown: true },
    { label: "Pages", hasDropdown: true },
    { label: "Contact", hasDropdown: false },
  ];

  return (
    <header className="items-start px-[166px] py-px relative self-stretch w-full flex-[0_0_auto] bg-white border-t [border-top-style:solid] border-b [border-bottom-style:solid] border-[#ececec] flex flex-col">
      <nav
        className="flex items-center justify-between relative self-stretch w-full flex-[0_0_auto]"
        aria-label="Main navigation"
      >
        <div className="inline-flex items-center justify-between relative flex-[0_0_auto]">
          <div className="inline-flex items-center relative flex-[0_0_auto]">
            <div className="inline-flex flex-col items-start pl-0 pr-[35px] py-0 relative flex-[0_0_auto]">
              <button
                className="inline-flex min-w-[260px] items-center justify-center pl-[23.55px] pr-[23.56px] py-0 relative flex-[0_0_auto] bg-[#3bb77e] rounded-[5px]"
                aria-label="Browse all categories"
                aria-expanded="false"
              >
                <img
                  className="relative flex-[0_0_auto]"
                  alt=""
                  src="https://c.animaapp.com/YP0auJCm/img/margin.svg"
                  aria-hidden="true"
                />

                <span className="relative flex items-center justify-center w-fit mt-[-1.00px] [font-family:'Quicksand',Helvetica] font-bold text-white text-base text-center tracking-[0] leading-[44px] whitespace-nowrap">
                  Browse All Categories
                </span>

                <img
                  className="relative flex-[0_0_auto]"
                  alt=""
                  src="https://c.animaapp.com/YP0auJCm/img/margin-1.svg"
                  aria-hidden="true"
                />
              </button>
            </div>

            <div className="inline-flex flex-col min-w-40 items-start pl-0 pr-[50px] py-0 relative flex-[0_0_auto]">
              <div className="inline-flex flex-col min-w-[110px] items-start pl-[25px] pr-[9.33px] py-0 relative flex-[0_0_auto]">
                <a
                  href="#hot-deals"
                  className="inline-flex items-start relative flex-[0_0_auto]"
                  aria-label="Hot Deals"
                >
                  <span className="relative flex items-center justify-center w-fit mt-[-1.00px] [font-family:'Quicksand',Helvetica] font-bold text-[#253d4e] text-base tracking-[0] leading-[26px] whitespace-nowrap">
                    Hot Deals
                  </span>
                </a>

                <img
                  className="absolute top-[calc(50.00%_-_10px)] left-0 w-5 h-[21px]"
                  alt=""
                  src="https://c.animaapp.com/YP0auJCm/img/svg-3.svg"
                  aria-hidden="true"
                />
              </div>
            </div>
          </div>

          <ul className="inline-flex flex-col items-start relative flex-[0_0_auto]">
            <li className="inline-flex items-start gap-[4.5px] relative flex-[0_0_auto]">
              {navigationItems.map((item, index) => (
                <div
                  key={index}
                  className="inline-flex items-start px-[17px] py-0 relative flex-[0_0_auto]"
                >
                  {item.hasDropdown ? (
                    <button
                      className="relative flex items-center justify-center w-fit mt-[-1.00px] [font-family:'Quicksand',Helvetica] font-bold text-[#253d4e] text-base tracking-[0] leading-[70px] whitespace-nowrap"
                      aria-expanded="false"
                      aria-haspopup="true"
                    >
                      <span>{item.label}</span>
                      <img
                        className="ml-1 w-2 h-2"
                        alt=""
                        src={`https://c.animaapp.com/YP0auJCm/img/container-${index + 3}.svg`}
                        aria-hidden="true"
                      />
                    </button>
                  ) : (
                    <a
                      href={`#${item.label.toLowerCase()}`}
                      className="relative w-fit mt-[-1.00px] flex items-center justify-center [font-family:'Quicksand',Helvetica] font-bold text-[#253d4e] text-base tracking-[0] leading-[70px] whitespace-nowrap"
                    >
                      {item.label}
                    </a>
                  )}
                </div>
              ))}
            </li>
          </ul>
        </div>

        <div className="inline-flex items-center relative flex-[0_0_auto]">
          <img
            className="relative flex-[0_0_auto] h-[35px]"
            alt=""
            src="https://c.animaapp.com/YP0auJCm/img/svg-margin.svg"
            aria-hidden="true"
          />

          <div className="inline-flex flex-col items-start relative flex-[0_0_auto]">
            <div className="flex flex-col items-start relative self-stretch w-full flex-[0_0_auto]">
              <a
                href="tel:1900888123"
                className="relative flex items-center justify-center w-fit mt-[-1.00px] [font-family:'Quicksand',Helvetica] font-bold text-[#3bb77e] text-[26px] tracking-[0] leading-[26px] whitespace-nowrap"
                aria-label="Call support at 1900888123"
              >
                1900888123
              </a>
            </div>

            <div className="flex flex-col items-start relative self-stretch w-full flex-[0_0_auto]">
              <span className="relative flex items-center justify-center w-fit mt-[-1.00px] [font-family:'Lato',Helvetica] font-normal text-[#7e7e7e] text-xs tracking-[0.90px] leading-3 whitespace-nowrap">
                24/7 Support Center
              </span>
            </div>
          </div>
        </div>
      </nav>
    </header>
  );
};
