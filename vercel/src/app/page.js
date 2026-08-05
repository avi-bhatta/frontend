// The home page. It just stacks all the sections together.

import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Logos from "@/components/Logos";
import UseCases from "@/components/UseCases";
import Frameworks from "@/components/Frameworks";
import Stats from "@/components/Stats";
import CTA from "@/components/CTA";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <main className="flex-1">
        <Hero />
        <Logos />
        <UseCases />
        <Frameworks />
        <Stats />
        <CTA />
      </main>
      <Footer />
    </>
  );
}
