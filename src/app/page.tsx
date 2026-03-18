import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Marquee from "@/components/Marquee";
import Lookbook from "@/components/Lookbook";
import Features from "@/components/Features";
import Instagram from "@/components/Instagram";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="bg-[#0a0a0a] min-h-screen overflow-x-hidden">
      <Navbar />
      <Hero />
      <Marquee />
      <Lookbook />
      <Features />
      <Instagram />
      <Contact />
      <Footer />
    </main>
  );
}
