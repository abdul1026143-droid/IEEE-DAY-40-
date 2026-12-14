
import Link from "next/link";

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-slate-950 px-6 text-center text-white">
      <h1 className="text-5xl font-bold">
        Welcome to Resource Hub
      </h1>

      <p className="mt-5 text-slate-400">
        Explore useful learning resources and articles.
      </p>

      <Link
        href="/resources"
        className="mt-8 rounded-lg bg-cyan-500 px-7 py-3 font-semibold text-slate-950"
      >
        Explore Resources
      </Link>
    </main>
  );
}
