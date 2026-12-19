
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About Us | NexaFlow Digital",
  description:
    "Learn about NexaFlow Digital, our mission, vision and commitment to modern technology.",
};

export default function AboutPage() {
  return (
    <main className="bg-slate-950 text-white">

      {/* Introduction */}
      <section className="px-6 py-24">

        <div className="mx-auto max-w-5xl text-center">

          <p className="font-semibold text-teal-400">
            ABOUT NEXAFLOW
          </p>

          <h1 className="mt-5 text-4xl font-bold md:text-5xl">
            Building the Future Through Technology
          </h1>

          <p className="mx-auto mt-8 max-w-3xl leading-8 text-slate-400">
            NexaFlow Digital is a technology company focused on
            helping businesses succeed in the digital world.
            We combine creativity, innovation and modern technology
            to deliver effective digital solutions.
          </p>

        </div>

      </section>

      {/* Mission and Vision */}
      <section className="border-y border-slate-800 bg-slate-900 px-6 py-20">

        <div className="mx-auto grid max-w-6xl gap-8 md:grid-cols-2">

          <div className="rounded-2xl border border-slate-800 bg-slate-950 p-8">

            <h2 className="text-2xl font-bold text-teal-400">
              Our Mission
            </h2>

            <p className="mt-5 leading-8 text-slate-400">
              Our mission is to empower businesses through
              innovative technology, reliable services and
              user-friendly digital experiences.
            </p>

          </div>

          <div className="rounded-2xl border border-slate-800 bg-slate-950 p-8">

            <h2 className="text-2xl font-bold text-teal-400">
              Our Vision
            </h2>

            <p className="mt-5 leading-8 text-slate-400">
              Our vision is to become a trusted digital
              solutions partner by creating technology
              that makes a meaningful difference.
            </p>

          </div>

        </div>

      </section>

      {/* Company Values */}
      <section className="px-6 py-24">

        <div className="mx-auto max-w-6xl text-center">

          <h2 className="text-3xl font-bold">
            Why Choose NexaFlow?
          </h2>

          <div className="mt-12 grid gap-8 md:grid-cols-3">

            <div>
              <h3 className="text-xl font-bold text-teal-400">
                Innovation
              </h3>
              <p className="mt-3 text-slate-400">
                We use modern technology to solve business problems.
              </p>
            </div>

            <div>
              <h3 className="text-xl font-bold text-teal-400">
                Quality
              </h3>
              <p className="mt-3 text-slate-400">
                We focus on delivering reliable digital solutions.
              </p>
            </div>

            <div>
              <h3 className="text-xl font-bold text-teal-400">
                Collaboration
              </h3>
              <p className="mt-3 text-slate-400">
                We believe in building strong client relationships.
              </p>
            </div>

          </div>

        </div>

      </section>
<section className="border-t border-slate-800 bg-slate-900 px-6 py-20">
  <div className="mx-auto max-w-6xl text-center">
    <p className="font-semibold text-teal-400">OUR PEOPLE</p>

    <h2 className="mt-4 text-3xl font-bold text-white">
      Meet Our Team
    </h2>

    <p className="mx-auto mt-4 max-w-2xl text-slate-400">
      Our team brings together creative thinkers, designers and
      developers who work together to deliver digital solutions.
    </p>

    <div className="mt-12 grid gap-6 sm:grid-cols-2 md:grid-cols-3">
      <div className="rounded-2xl border border-slate-800 bg-slate-950 p-8">
        <h3 className="text-xl font-bold text-white">Ali Ahmed</h3>
        <p className="mt-2 text-teal-400">Project Manager</p>
      </div>

      <div className="rounded-2xl border border-slate-800 bg-slate-950 p-8">
        <h3 className="text-xl font-bold text-white">Sarah Malik</h3>
        <p className="mt-2 text-teal-400">UI/UX Designer</p>
      </div>

      <div className="rounded-2xl border border-slate-800 bg-slate-950 p-8">
        <h3 className="text-xl font-bold text-white">Usman Ali</h3>
        <p className="mt-2 text-teal-400">Web Developer</p>
      </div>
    </div>
  </div>
</section>
    </main>
  );
}
