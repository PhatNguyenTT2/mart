import React from "react";

export const NavigationSection = () => {
  const leftNavItems = [
    { label: "About Us", href: "#about" },
    { label: "My Account", href: "#account" },
    { label: "Wishlist", href: "#wishlist" },
    { label: "Order Tracking", href: "#tracking" },
  ];

  const rightNavItems = [
    {
      label: "English",
      hasDropdown: true,
      icon: "https://c.animaapp.com/YP0auJCm/img/container-1.svg",
    },
    {
      label: "INR",
      hasDropdown: true,
      icon: "https://c.animaapp.com/YP0auJCm/img/container-1.svg",
    },
  ];

  return (
    <nav
      className="flex flex-col items-start pt-2.5 pb-[11px] px-[154px] relative self-stretch w-full flex-[0_0_auto] border-b [border-bottom-style:solid] border-[#ececec]"
      role="navigation"
      aria-label="Top navigation"
    >
      <div className="flex flex-wrap items-center gap-[0px_0px] relative self-stretch w-full flex-[0_0_auto]">
        <div className="flex flex-col max-w-[1604px] items-start px-3 py-0 relative flex-1 grow">
          <ul
            className="flex w-full items-start relative self-stretch flex-[0_0_auto]"
            role="list"
          >
            {leftNavItems.map((item, index) => (
              <li
                key={index}
                className={`inline-flex flex-col items-start justify-center ${index < leftNavItems.length - 1 ? "pl-0 pr-5 py-0" : ""} relative self-stretch flex-[0_0_auto]`}
              >
                <div className="inline-flex items-center relative flex-1 grow">
                  <a
                    href={item.href}
                    className="inline-flex flex-col items-start relative flex-[0_0_auto]"
                  >
                    <span className="[font-family:'Lato',Helvetica] font-normal text-[#7e7e7e] text-[13px] leading-[13px] relative flex items-center justify-center w-fit mt-[-1.00px] tracking-[0] whitespace-nowrap hover:text-[#3bb77e] transition-colors">
                      {item.label}
                    </span>
                  </a>

                  {index < leftNavItems.length - 1 && (
                    <div
                      className="absolute top-[calc(50.00%_-_5px)] -right-2.5 w-px h-2.5 bg-[#dedfe2]"
                      aria-hidden="true"
                    />
                  )}
                </div>
              </li>
            ))}
          </ul>
        </div>

        <div className="flex flex-col max-w-[1604px] items-start px-3 py-0 relative flex-1 grow">
          <div className="relative self-stretch w-full h-5">
            <div className="flex flex-col w-full items-center px-0 py-[5px] relative">
              <p className="relative flex items-center justify-center w-fit mt-[-1.00px] [font-family:'Lato',Helvetica] font-bold text-[#3bb77e] text-sm text-center tracking-[0] leading-[10px] whitespace-nowrap">
                100% Secure delivery without contacting the courier
              </p>
            </div>
          </div>
        </div>

        <div className="flex flex-col max-w-[1604px] items-start px-3 py-0 relative flex-1 grow">
          <div className="flex items-start justify-end relative self-stretch w-full flex-[0_0_auto]">
            <ul
              className="inline-flex items-start relative self-stretch flex-[0_0_auto]"
              role="list"
            >
              <li className="inline-flex flex-col items-start justify-center pl-0 pr-5 py-0 relative self-stretch flex-[0_0_auto]">
                <div className="inline-flex items-center relative flex-1 grow">
                  <div
                    className="absolute top-[calc(50.00%_-_5px)] -right-2.5 w-px h-2.5 bg-[#dedfe2]"
                    aria-hidden="true"
                  />

                  <span className="relative flex items-center justify-center w-fit mt-[-0.50px] ml-[-2.84e-14px] [font-family:'Lato',Helvetica] font-normal text-[#7e7e7e] text-[13px] tracking-[0] leading-[13px] whitespace-nowrap">
                    Need help? Call Us:
                  </span>

                  <a
                    href="tel:+1800900122"
                    className="inline-flex flex-col items-start relative flex-[0_0_auto] ml-[-2.84e-14px]"
                  >
                    <span className="relative flex items-center justify-center w-fit mt-[-1.00px] [font-family:'Lato',Helvetica] font-normal text-[#3bb77e] text-[13px] tracking-[0] leading-[13px] whitespace-nowrap hover:underline">
                      +1800900122
                    </span>
                  </a>
                </div>
              </li>

              {rightNavItems.map((item, index) => (
                <li
                  key={index}
                  className={`inline-flex ${index < rightNavItems.length - 1 ? "flex-col items-start justify-center pl-0 pr-5 py-0" : "items-center"} relative self-stretch flex-[0_0_auto]`}
                >
                  {index < rightNavItems.length - 1 ? (
                    <div className="inline-flex items-center relative flex-1 grow">
                      <button
                        className="inline-flex items-start gap-[2.84e-14px] pl-0 pr-[5px] py-[0.5px] relative flex-[0_0_auto] cursor-pointer hover:opacity-80 transition-opacity"
                        aria-label={`Select ${item.label}`}
                        aria-haspopup="true"
                      >
                        <span className="relative flex items-center justify-center w-fit mt-[-1.00px] [font-family:'Lato',Helvetica] font-normal text-[#7e7e7e] text-[13px] tracking-[0] leading-[13px] whitespace-nowrap">
                          {item.label}
                        </span>

                        <img
                          className="relative flex-[0_0_auto]"
                          alt="Dropdown arrow"
                          src={item.icon}
                        />
                      </button>

                      <div
                        className="absolute top-[calc(50.00%_-_5px)] -right-2.5 w-px h-2.5 bg-[#dedfe2]"
                        aria-hidden="true"
                      />
                    </div>
                  ) : (
                    <button
                      className="inline-flex items-start gap-[4.62e-14px] pl-0 pr-[5px] py-[0.5px] relative flex-[0_0_auto] cursor-pointer hover:opacity-80 transition-opacity"
                      aria-label={`Select ${item.label}`}
                      aria-haspopup="true"
                    >
                      <span className="relative flex items-center justify-center w-fit mt-[-1.00px] [font-family:'Lato',Helvetica] font-normal text-[#7e7e7e] text-[13px] tracking-[0] leading-[13px] whitespace-nowrap">
                        {item.label}
                      </span>

                      <img
                        className="relative flex-[0_0_auto]"
                        alt="Dropdown arrow"
                        src={item.icon}
                      />
                    </button>
                  )}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </nav>
  );
};
