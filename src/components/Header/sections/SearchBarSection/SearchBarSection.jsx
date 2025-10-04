import React, { useState } from "react";

export const SearchBarSection = () => {
  const [searchQuery, setSearchQuery] = useState("");

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    console.log("Search query:", searchQuery);
  };

  const iconItems = [
    {
      id: "compare",
      icon: "https://c.animaapp.com/YP0auJCm/img/svg.svg",
      label: "Compare",
      count: 0,
    },
    {
      id: "wishlist",
      icon: "https://c.animaapp.com/YP0auJCm/img/svg-1.svg",
      label: "Wishlist",
      count: 0,
    },
    {
      id: "cart",
      icon: "https://c.animaapp.com/YP0auJCm/img/svg-2.svg",
      label: "Cart",
      count: 0,
    },
  ];

  return (
    <header className="flex w-[1580px] items-center relative flex-[0_0_auto]">
      <div className="inline-flex flex-col items-start pl-0 pr-[70px] py-0 relative flex-[0_0_auto]">
        <div className="inline-flex flex-col items-center justify-center relative flex-[0_0_auto]">
          <img
            src="https://c.animaapp.com/YP0auJCm/img/nest@2x.png"
            alt="Nest Logo"
            className="relative max-w-[170px] w-[170px] h-[52.17px] object-cover"
          />
        </div>
      </div>

      <div className="flex items-center justify-between relative flex-1 grow">
        <div className="flex flex-col items-start relative flex-1 grow">
          <form
            onSubmit={handleSearchSubmit}
            className="w-[600px] items-start p-0.5 flex-[0_0_auto] bg-white rounded border-2 border-solid border-[#bce3c9] flex justify-center relative"
          >
            <div className="flex flex-col max-w-[1920px] items-start relative flex-1 grow self-stretch">
              <div className="relative self-stretch w-full h-[46px] rounded-[3px] overflow-hidden">
                <label htmlFor="search-input" className="sr-only">
                  Search for products
                </label>
                <input
                  id="search-input"
                  type="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search for products..."
                  className="w-[calc(100%_-_30px)] absolute top-3.5 left-[15px] border-[none] [background:none] mt-[-1.00px] [font-family:'Lato',Helvetica] font-normal italic text-[#999999] text-sm tracking-[0] leading-[normal] p-0"
                  aria-label="Search for products"
                />

                <div className="flex w-[calc(100%_-_30px)] items-center justify-center absolute top-3.5 left-[15px]">
                  <div className="relative flex-1 grow h-[17px]" />
                </div>
              </div>

              <button
                type="submit"
                className="all-[unset] box-border inline-flex flex-col min-w-[50px] h-10 items-center justify-center px-[22px] py-0 absolute top-[calc(50.00%_-_20px)] right-0.5 bg-[#3bb77e] rounded-[3px] cursor-pointer"
                aria-label="Search"
              >
                <span className="items-center w-fit [font-family:'Quicksand',Helvetica] font-semibold text-white text-sm text-center tracking-[0] leading-[14px] whitespace-nowrap flex justify-center relative">
                  Search
                </span>
              </button>
            </div>
          </form>
        </div>

        <nav
          className="inline-flex items-center justify-end relative flex-[0_0_auto]"
          aria-label="Main navigation"
        >
          <div className="inline-flex items-center relative flex-[0_0_auto]">
            <div className="inline-flex flex-col items-start px-[30px] py-0 relative flex-[0_0_auto]">
              <a
                href="#become-vendor"
                className="relative w-[171.08px] h-10 bg-white rounded-[5px] border border-solid border-[#ececec] shadow-[5px_5px_15px_#0000000d] flex items-center justify-center no-underline"
                aria-label="Become a vendor"
              >
                <span className="w-[117px] h-[26px] flex items-center justify-center [font-family:'Quicksand',Helvetica] font-medium text-[#3bb77e] text-sm text-center tracking-[0.50px] leading-[26px] whitespace-nowrap">
                  Became Vendor
                </span>

                <img
                  className="w-4 h-5 ml-2"
                  alt=""
                  src="https://c.animaapp.com/YP0auJCm/img/container-2.svg"
                  aria-hidden="true"
                />
              </a>
            </div>

            {iconItems.map((item) => (
              <div
                key={item.id}
                className="inline-flex h-[34px] items-end px-2.5 py-0 relative flex-[0_0_auto]"
              >
                <a
                  href={`#${item.id}`}
                  className="relative flex items-center no-underline"
                  aria-label={`${item.label} (${item.count} items)`}
                >
                  <div className="relative">
                    <img
                      className={`${item.id === "compare"
                          ? "w-[26px] h-[26px]"
                          : item.id === "wishlist"
                            ? "w-[25px] h-[25px]"
                            : "w-[25px] h-[25px]"
                        }`}
                      alt=""
                      src={item.icon}
                      aria-hidden="true"
                    />

                    <div
                      className="w-5 h-5 items-center absolute -top-2 left-3 bg-[#3bb77e] rounded-[20px] flex flex-col justify-center"
                      aria-hidden="true"
                    >
                      <span className="relative flex items-center justify-center w-fit [font-family:'Lato',Helvetica] font-normal text-white text-xs text-center tracking-[0] leading-5 whitespace-nowrap">
                        {item.count}
                      </span>
                    </div>
                  </div>

                  <span className="ml-2 flex items-center justify-center [font-family:'Lato',Helvetica] font-normal text-[#7e7e7e] text-base tracking-[0] leading-4 whitespace-nowrap">
                    {item.label}
                  </span>
                </a>
              </div>
            ))}

            <div className="inline-flex h-[34px] items-end pl-2 pr-0 py-0 relative flex-[0_0_auto]">
              <a
                href="#account"
                className="flex items-center no-underline"
                aria-label="Account"
              >
                <img
                  className="relative flex-[0_0_auto]"
                  alt=""
                  src="https://c.animaapp.com/YP0auJCm/img/199.svg"
                  aria-hidden="true"
                />

                <span className="inline-flex flex-col items-start pt-[12.5px] pb-[1.5px] px-0 relative flex-[0_0_auto]">
                  <span className="relative flex items-center justify-center w-fit mt-[-1.00px] [font-family:'Lato',Helvetica] font-normal text-[#7e7e7e] text-base tracking-[0] leading-4 whitespace-nowrap">
                    Account
                  </span>
                </span>
              </a>
            </div>
          </div>
        </nav>
      </div>
    </header>
  );
};
