import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Problem from "@/components/Problem";
import HowItWorks from "@/components/HowItWorks";
import Features from "@/components/Features";
import Testimonials from "@/components/Testimonials";
import Metrics from "@/components/Metrics";
import Pricing from "@/components/Pricing";
import FinalCTA from "@/components/FinalCTA";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="min-h-screen bg-[#0A0B0F]">
      <Navbar />
      <Hero />
      <Problem />
      <HowItWorks />
      <Features />
      <Testimonials />
      <Metrics />
      <Pricing />
      <FinalCTA />
      <Footer />
    </main>
  );
}
