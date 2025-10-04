const LOGO = "https://www.figma.com/api/mcp/asset/3a565ad9-6a0f-489c-a491-fb435af15e3a";
const APP_STORE = "https://www.figma.com/api/mcp/asset/12e0e60a-762e-467d-b751-0caede65b37d";
const GOOGLE_PLAY = "https://www.figma.com/api/mcp/asset/f39d6d1f-6110-4d93-bd36-20e545656def";
const PAYMENT_GATEWAYS = "https://www.figma.com/api/mcp/asset/4f6f4bde-0948-47de-b2ea-ca7f50dd0908";

const LOCATION_ICON = "https://www.figma.com/api/mcp/asset/ebc820a0-263a-488f-bd4f-831ef8ffa273";
const PHONE_ICON = "https://www.figma.com/api/mcp/asset/f717f444-2983-4e51-be7a-7d9a1b247d73";
const EMAIL_ICON = "https://www.figma.com/api/mcp/asset/2d306456-10c9-4cef-be85-9592896a2e87";
const CLOCK_ICON = "https://www.figma.com/api/mcp/asset/cf2c5003-fb7c-48d0-b4ae-f4e59344c37c";

const COMPANY_LINKS = [
  "About Us",
  "Delivery Information",
  "Privacy Policy",
  "Terms & Conditions",
  "Contact Us",
  "Support Center",
  "Careers"
];

const ACCOUNT_LINKS = [
  "Sign In",
  "View Cart",
  "My Wishlist",
  "Track My Order",
  "Help Ticket",
  "Shipping Details",
  "Compare products"
];

const CORPORATE_LINKS = [
  "Become a Vendor",
  "Affiliate Program",
  "Farm Business",
  "Farm Careers",
  "Our Suppliers",
  "Accessibility",
  "Promotions"
];

const POPULAR_LINKS = [
  "Milk & Flavoured Milk",
  "Butter and Margarine",
  "Eggs Substitutes",
  "Marmalades",
  "Sour Cream and Dips",
  "Tea & Kombucha",
  "Cheese"
];

export default function AboutSection() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-8">
      {/* Column 1: About */}
      <div className="xl:col-span-1">
        <div className="mb-6">
          <img src={LOGO} alt="Logo" className="h-[61px] w-[200px] object-contain" />
        </div>
        <p className="font-['Lato',sans-serif] text-[#253d4e] text-[14px] leading-[24px] mb-6">
          Awesome grocery store website
          <br />
          template
        </p>

        {/* Contact Info */}
        <div className="space-y-3">
          <div className="flex items-start gap-2">
            <img src={LOCATION_ICON} alt="" className="w-[15px] h-[15px] mt-1 flex-shrink-0" />
            <div>
              <span className="font-['Quicksand',sans-serif] font-semibold text-[#253d4e] text-[13px] leading-[22px]">
                Address:{" "}
              </span>
              <span className="font-['Lato',sans-serif] text-[#253d4e] text-[13px] leading-[22px]">
                5171 W Campbell Ave undefined Kent, Utah 53127 United States
              </span>
            </div>
          </div>

          <div className="flex items-start gap-2">
            <img src={PHONE_ICON} alt="" className="w-[15px] h-[15px] mt-1 flex-shrink-0" />
            <div>
              <span className="font-['Quicksand',sans-serif] font-semibold text-[#253d4e] text-[13px] leading-[22px]">
                Call Us:{" "}
              </span>
              <a href="tel:+91-540-025-124553" className="font-['Lato',sans-serif] text-[#3bb77e] text-[13px] leading-[22px] whitespace-nowrap">
                (+91)-540-025-124553
              </a>
            </div>
          </div>

          <div className="flex items-start gap-2">
            <img src={EMAIL_ICON} alt="" className="w-[15px] h-[15px] mt-1 flex-shrink-0" />
            <div>
              <span className="font-['Quicksand',sans-serif] font-semibold text-[#253d4e] text-[13px] leading-[22px]">
                Email:{" "}
              </span>
              <a href="mailto:sale@Nest.com" className="font-['Lato',sans-serif] text-[#3bb77e] text-[13px] leading-[22px] whitespace-nowrap">
                sale@Nest.com
              </a>
            </div>
          </div>

          <div className="flex items-start gap-2">
            <img src={CLOCK_ICON} alt="" className="w-[15px] h-[15px] mt-1 flex-shrink-0" />
            <div>
              <span className="font-['Quicksand',sans-serif] font-semibold text-[#253d4e] text-[13px] leading-[22px]">
                Hours:{" "}
              </span>
              <span className="font-['Lato',sans-serif] text-[#253d4e] text-[13px] leading-[22px] whitespace-nowrap">
                10:00 - 18:00, Mon - Sat
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Column 2: Company */}
      <div>
        <h3 className="font-['Quicksand',sans-serif] font-bold text-[#253d4e] text-[24px] leading-[28.8px] mb-5">
          Company
        </h3>
        <ul className="space-y-2">
          {COMPANY_LINKS.map((link, index) => (
            <li key={index}>
              <a href="#" className="font-['Lato',sans-serif] text-[#253d4e] text-[14px] leading-[22px] hover:text-[#3bb77e] transition-colors whitespace-nowrap">
                {link}
              </a>
            </li>
          ))}
        </ul>
      </div>

      {/* Column 3: Account */}
      <div>
        <h3 className="font-['Quicksand',sans-serif] font-bold text-[#253d4e] text-[24px] leading-[28.8px] mb-5">
          Account
        </h3>
        <ul className="space-y-2">
          {ACCOUNT_LINKS.map((link, index) => (
            <li key={index}>
              <a href="#" className="font-['Lato',sans-serif] text-[#253d4e] text-[14px] leading-[22px] hover:text-[#3bb77e] transition-colors whitespace-nowrap">
                {link}
              </a>
            </li>
          ))}
        </ul>
      </div>

      {/* Column 4: Corporate */}
      <div>
        <h3 className="font-['Quicksand',sans-serif] font-bold text-[#253d4e] text-[24px] leading-[28.8px] mb-5">
          Corporate
        </h3>
        <ul className="space-y-2">
          {CORPORATE_LINKS.map((link, index) => (
            <li key={index}>
              <a href="#" className="font-['Lato',sans-serif] text-[#253d4e] text-[14px] leading-[22px] hover:text-[#3bb77e] transition-colors whitespace-nowrap">
                {link}
              </a>
            </li>
          ))}
        </ul>
      </div>

      {/* Column 5: Popular */}
      <div>
        <h3 className="font-['Quicksand',sans-serif] font-bold text-[#253d4e] text-[24px] leading-[28.8px] mb-5">
          Popular
        </h3>
        <ul className="space-y-2">
          {POPULAR_LINKS.map((link, index) => (
            <li key={index}>
              <a href="#" className="font-['Lato',sans-serif] text-[#253d4e] text-[14px] leading-[22px] hover:text-[#3bb77e] transition-colors whitespace-nowrap">
                {link}
              </a>
            </li>
          ))}
        </ul>
      </div>

      {/* Column 6: Install App */}
      <div>
        <h3 className="font-['Quicksand',sans-serif] font-bold text-[#253d4e] text-[24px] leading-[30px] mb-2 whitespace-nowrap">
          Install App
        </h3>
        <p className="font-['Lato',sans-serif] text-[#7e7e7e] text-[14px] leading-[24px] mb-4">
          From App Store or Google Play
        </p>

        {/* App Store Buttons */}
        <div className="flex gap-2 mb-6">
          <a href="#" className="block">
            <img src={APP_STORE} alt="App Store" className="h-[40px] w-auto" />
          </a>
          <a href="#" className="block">
            <img src={GOOGLE_PLAY} alt="Google Play" className="h-[40px] w-auto" />
          </a>
        </div>

        <p className="font-['Lato',sans-serif] text-[#253d4e] text-[14px] leading-[24px] mb-3 whitespace-nowrap">
          Secured Payment Gateways
        </p>
        <img src={PAYMENT_GATEWAYS} alt="Payment Gateways" className="w-[200px] h-auto" />
      </div>
    </div>
  );
}
