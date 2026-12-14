
import Link from "next/link";
import type { Resource } from "../lib/types";

interface ResourceCardProps {
  resource: Resource;
}

export default function ResourceCard({
  resource,
}: ResourceCardProps) {
  return (
    <div className="rounded-2xl border border-slate-700 bg-slate-900 p-6 transition hover:-translate-y-1 hover:border-cyan-400">
      <span className="text-sm font-semibold text-cyan-400">
        Resource #{resource.id}
      </span>

      <h2 className="mt-3 text-xl font-bold text-white">
        {resource.title}
      </h2>

      <p className="mt-3 leading-7 text-slate-400">
        {resource.body}
      </p>

      <Link
        href={`/resources/${resource.id}`}
        className="mt-5 inline-block font-semibold text-cyan-400"
      >
        Read More →
      </Link>
    </div>
  );
}
