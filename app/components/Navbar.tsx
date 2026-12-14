
import Link from "next/link";

export default function Navbar() {
  return (
    <nav className="border-b border-slate-800 bg-slate-950 px-6 py-5">
      <div className="mx-auto flex max-w-7xl items-center justify-between">

        <Link
          href="/"
          className="text-2xl font-bold text-cyan-400"
        >
          ResourceHub
        </Link>

        <div className="flex items-center gap-6 text-sm font-medium text-slate-300">

          <Link href="/" className="hover:text-cyan-400">
            Home
          </Link>

          <Link href="/resources" className="hover:text-cyan-400">
            Resources
          </Link>

          <Link href="/about" className="hover:text-cyan-400">
            About
          </Link>

        </div>

      </div>
    </nav>
  );
}
