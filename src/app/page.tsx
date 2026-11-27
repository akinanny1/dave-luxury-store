
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import WhatsAppButton from "@/components/layout/WhatsAppButton";

import Hero from "@/components/sections/Hero";
import About from "@/components/sections/About";
import Perfumes from "@/components/sections/Perfumes";
import Jewelry from "@/components/sections/Jewelry";
import WhyChooseUs from "@/components/sections/WhyChooseUs";
import Testimonials from "@/components/sections/Testimonials";
import Contact from "@/components/sections/Contact";

export default function Home() {
  return (
    <main>
      <Navbar />

      <Hero />
      <About />
      <Perfumes />
      <Jewelry />
      <WhyChooseUs />
      <Testimonials />
      <Contact />

      <Footer />
      <WhatsAppButton />
    </main>
  );
}
