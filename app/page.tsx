
import Hero from "./components/Hero";
import ServicesSection from "./components/ServicesSection";
import Stats from "./components/Stats";
import Testimonials from "./components/Testimonials";

export default function Home() {
  return (
    <main>
      <Hero />
      <ServicesSection />
      <Stats />
      <Testimonials />
    </main>
  );
}
