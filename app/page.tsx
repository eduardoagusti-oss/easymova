import Hero from "@/sections/Hero";
import HowItWorks from "@/sections/HowItWorks";
import LandingPack from "@/sections/LandingPack";
import Testimonials from "@/sections/Testimonials";
import FinalCTA from "@/sections/FinalCTA";

export default function Home() {
  return (
    <main>
      <Hero />
      <HowItWorks />
      <LandingPack />
      <Testimonials />
      <FinalCTA />
    </main>
  );
}