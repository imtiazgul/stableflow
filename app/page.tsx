import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import Featured from "../components/Featured";
import Testimonials from "../components/Testimonials";
import CTA from "../components/CTA";
import Footer from "../components/Footer";
import Stats from "../components/Stats";
import Documentation from "../components/Documentation";

export default function Home() {
  return (
    <main className="min-h-screen bg-slate-950 text-white">
      <Navbar />
      <Hero />
      <Stats />
      <Featured />
      <Documentation />
      <Testimonials />
      <CTA />
      <Footer />
      
  </main>
  );
}
