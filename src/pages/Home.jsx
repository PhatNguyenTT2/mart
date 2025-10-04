import { Header } from "../components/Header";
import { Hero } from "../components/Hero";
import { Product } from "../components/Product";
import { Category } from "../components/Category";
import { Deal } from "../components/Deal";
import { Banner } from "../components/Banner";
import { SpecialProduct } from "../components/SpecialProduct";
import { FeaturesRow } from "../components/FeaturesRow";
import { Footer } from "../components/Footer";

export default function Home() {
  return (
    <>
      <Header />
      <Hero />
      <div className="flex gap-8 max-w-[1440px] mx-auto px-8 py-8">
        <div className="flex-1">
          <Product />
        </div>
        <div>
          <Category />
        </div>
      </div>
      <Deal />
      <Banner />
      <SpecialProduct />
      <FeaturesRow />
      <Footer />
    </>
  );
}
