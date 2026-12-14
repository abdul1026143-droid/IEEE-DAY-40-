
import Link from "next/link";

export default function NotFound() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-slate-950 px-6 text-center text-white">
      <h1 className="mb-4 text-7xl font-bold text-cyan-400">
        404
      </h1>

      <h2 className="mb-3 text-2xl font-semibold">
        Page Not Found
      </h2>

      <p className="mb-6 text-slate-400">
        Sorry, the page you are looking for does not exist.
      </p>

      <Link
        href="/"
        className="rounded-lg bg-cyan-500 px-6 py-3 font-semibold text-slate-950 hover:bg-cyan-400"
      >
        Return Home
      </Link>
    </main>
  );
}
