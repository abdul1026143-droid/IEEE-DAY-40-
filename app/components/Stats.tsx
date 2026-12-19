
const statistics = [
  { number: "50+", label: "Projects Completed" },
  { number: "30+", label: "Happy Clients" },
  { number: "4+", label: "Years Experience" },
  { number: "15+", label: "Team Members" },
];

export default function Stats() {
  return (
    <section className="border-y border-slate-800 bg-slate-900 px-6 py-20">

      <div className="mx-auto max-w-7xl">

        <div className="mb-12 text-center">
          <h2 className="text-3xl font-bold text-white">
            Our Achievements
          </h2>

          <p className="mt-4 text-slate-400">
            Numbers that reflect our commitment to excellence.
          </p>
        </div>

        <div className="grid grid-cols-2 gap-8 md:grid-cols-4">

          {statistics.map((item) => (
            <div key={item.label} className="text-center">

              <h3 className="text-4xl font-bold text-teal-400">
                {item.number}
              </h3>

              <p className="mt-3 text-sm text-slate-400">
                {item.label}
              </p>

            </div>
          ))}

        </div>

      </div>

    </section>
  );
}
