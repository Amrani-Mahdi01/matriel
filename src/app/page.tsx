import Hero from "@/components/Hero";
import BestSellers from "@/components/BestSellers";
import PromoBanner from "@/components/PromoBanner";
import Brands from "@/components/Brands";
import Newsletter from "@/components/Newsletter";
import HelpCTA from "@/components/HelpCTA";

export default function Home() {
  return (
    <main>
      <Hero />
      <BestSellers />
      <PromoBanner />
      <Brands />
      <Newsletter />
      <HelpCTA />
    </main>
  );
}
