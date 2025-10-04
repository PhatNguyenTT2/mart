import React, { useState } from "react";

export const NewsletterSection = () => {
  const [email, setEmail] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Newsletter signup:", email);
    // TODO: Add newsletter signup logic
  };

  return (
    <>
      {/* Newsletter description */}
      <div
        className="flex flex-col items-start pb-[65px] pt-0 px-0 relative w-full"
        data-name="Description Margin"
      >
        <div
          className="flex flex-col items-center relative w-full"
          data-name="Description Container"
        >
          <div
            className="flex flex-col font-['Lato',Helvetica] justify-center leading-[0] font-normal relative text-[#7e7e7e] text-[30px] text-center w-full"
            data-name="Description Text"
          >
            <p className="leading-[28px] whitespace-pre-wrap">
              Sign up for the daily newsletter
            </p>
          </div>
        </div>
      </div>

      {/* Newsletter form */}
      <div
        className="flex items-center justify-center relative w-full"
        data-name="Form Container"
      >
        <form
          onSubmit={handleSubmit}
          className="bg-white flex flex-col items-start max-w-[450px] min-w-[450px] relative rounded-[50px]"
          data-name="Newsletter Form"
        >
          <div className="flex flex-col items-center relative w-full">
            <div className="bg-white flex h-[64px] items-start justify-center overflow-clip px-[30px] py-[22.5px] relative rounded-[50px] w-full">
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Your email address"
                className="flex-1 font-['Lato',Helvetica] text-[16px] text-[#838383] outline-none bg-transparent"
                aria-label="Email address"
                required
              />
            </div>
          </div>

          <button
            type="submit"
            className="absolute bg-[#3bb77e] flex flex-col h-[64px] items-center overflow-clip pb-[22.7px] pt-[22.3px] px-[30px] right-[-0.95px] rounded-[50px] top-0 hover:bg-[#2ea06b] transition-colors"
            aria-label="Subscribe to newsletter"
          >
            <span className="font-['Quicksand',sans-serif] font-medium text-[16px] text-center text-white whitespace-nowrap leading-[18.4px]">
              Subscribe
            </span>
          </button>
        </form>
      </div>
    </>
  );
};
