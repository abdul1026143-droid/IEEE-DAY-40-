
import TestimonialCard from "./TestimonialCard";

const testimonials = [
  {
    name: "Ahmed Khan",
    role: "Business Owner",
    message:
      "NexaFlow helped us build a professional website that improved our online presence.",
  },
  {
    name: "Sarah Malik",
    role: "Startup Founder",
    message:
      "Their design team understood our vision and delivered an excellent user experience.",
  },
  {
    name: "Usman Ali",
    role: "Project Manager",
    message:
      "The team provided reliable digital solutions and excellent communication throughout the project.",
  },
];

export default function Testimonials() {
  return (
    <section className="bg-slate-950 px-6 py-24">

      <div className="mx-auto max-w-7xl">

        <div className="mb-14 text-center">

          <p className="font-semibold text-teal-400">
            CLIENT FEEDBACK
          </p>

          <h2 className="mt-4 text-3xl font-bold text-white md:text-4xl">
            What Our Clients Say
          </h2>

        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">

          {testimonials.map((item) => (
            <TestimonialCard
              key={item.name}
              name={item.name}
              role={item.role}
              message={item.message}
            />
          ))}

        </div>

      </div>

    </section>
  );
}
