
import ServiceCard from "./ServiceCard";

const services = [
  {
    number: "01",
    title: "Web Development",
    description:
      "We build responsive, modern and high-performance websites for businesses.",
  },
  {
    number: "02",
    title: "UI/UX Design",
    description:
      "We create attractive and user-friendly designs that improve customer experiences.",
  },
  {
    number: "03",
    title: "Mobile App Development",
    description:
      "We develop modern mobile applications that help businesses connect with customers.",
  },
  {
    number: "04",
    title: "Digital Consulting",
    description:
      "We provide technology guidance and digital strategies to help businesses grow.",
  },
];

export default function ServicesSection() {
  return (
    <section className="bg-slate-950 px-6 py-24">

      <div className="mx-auto max-w-7xl">

        <div className="mb-14 text-center">

          <p className="font-semibold text-teal-400">
            WHAT WE DO
          </p>

          <h2 className="mt-4 text-3xl font-bold text-white md:text-4xl">
            Our Professional Services
          </h2>

          <p className="mx-auto mt-4 max-w-2xl text-slate-400">
            We provide innovative digital solutions to help
            businesses succeed in the modern world.
          </p>

        </div>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">

          {services.map((service) => (
            <ServiceCard
              key={service.number}
              number={service.number}
              title={service.title}
              description={service.description}
            />
          ))}

        </div>

      </div>

    </section>
  );
}
