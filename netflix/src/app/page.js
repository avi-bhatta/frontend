import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import GradientDivider from "@/components/GradientDivider";
import TrendingSection from "@/components/TrendingSection";
import FeaturesSection from "@/components/FeaturesSection";
import FAQSection from "@/components/FAQSection";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <div>
      <Navbar />
      <HeroSection />
      <GradientDivider />
      <TrendingSection />
      <FeaturesSection />
      <FAQSection />
      <Footer />
    </div>
  );
}
