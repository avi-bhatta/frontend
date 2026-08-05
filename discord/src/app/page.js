import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import FeatureCard from "@/components/FeatureCard";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <div className="bg-gradient-to-b from-[#25276d] to-[#2e2d6e]">
        <Navbar />
        <Hero />
        <FeatureCard />
      </div>
      <Footer />
    </>
  );
}
