
import type { Metadata } from "next";
import ServicesSection from "../components/ServicesSection";

export const metadata: Metadata = {
  title: "Our Services | NexaFlow Digital",
  description:
    "Explore web development, UI/UX design, mobile app development and digital consulting services.",
};

export default function ServicesPage() {
  return (
    <main>
      <section className="bg-slate-950 px-6 py-16 text-center">
        <h1 className="text-4xl font-bold text-white md:text-5xl">
          Our Services
        </h1>

        <p className="mx-auto mt-5 max-w-2xl text-slate-400">
          Discover our professional digital solutions
          designed to help your business grow.
        </p>
      </section>

      <ServicesSection />
    </main>
  );
}
