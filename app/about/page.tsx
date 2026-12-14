
import Link from "next/link";

export default function AboutPage() {
  return (
    <main className="min-h-screen bg-slate-950 px-6 py-20 text-white">

      <div className="mx-auto max-w-5xl">

        <div className="text-center">
          <p className="font-semibold uppercase tracking-widest text-cyan-400">
            Who We Are
          </p>

          <h1 className="mt-4 text-4xl font-bold md:text-5xl">
            About Resource Hub
          </h1>

          <p className="mx-auto mt-6 max-w-2xl leading-8 text-slate-400">
            Resource Hub is a learning platform designed to help
            users discover useful articles, tutorials, and
            educational content in one place.
          </p>
        </div>

        <div className="mt-16 grid gap-6 md:grid-cols-2">

          <div className="rounded-2xl border border-slate-700 bg-slate-900 p-8">
            <h2 className="text-2xl font-bold text-cyan-400">
              Our Mission
            </h2>

            <p className="mt-4 leading-7 text-slate-400">
              Our mission is to make learning resources easier
              to discover and access through a simple,
              user-friendly platform.
            </p>
          </div>

          <div className="rounded-2xl border border-slate-700 bg-slate-900 p-8">
            <h2 className="text-2xl font-bold text-cyan-400">
              Our Vision
            </h2>

            <p className="mt-4 leading-7 text-slate-400">
              We aim to create a useful digital library where
              learners can explore information and improve
              their knowledge.
            </p>
          </div>

        </div>

        <div className="mt-12 text-center">
          <Link
            href="/resources"
            className="inline-block rounded-lg bg-cyan-500 px-7 py-3 font-semibold text-slate-950 hover:bg-cyan-400"
          >
            Explore Resources
          </Link>
        </div>

      </div>
    </main>
  );
}
