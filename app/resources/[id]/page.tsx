
import Link from "next/link";
import { notFound } from "next/navigation";
import { getResourceById } from "../../lib/resources";

interface ResourceDetailsProps {
  params: Promise<{
    id: string;
  }>;
}

export default async function ResourceDetails({
  params,
}: ResourceDetailsProps) {

  const { id } = await params;

  const resource = await getResourceById(id);

  if (!resource) {
    notFound();
  }

  return (
    <main className="min-h-screen bg-slate-950 px-6 py-16 text-white">

      <div className="mx-auto max-w-3xl">

        <Link
          href="/resources"
          className="text-cyan-400 hover:text-cyan-300"
        >
          ← Back to Resources
        </Link>

        <div className="mt-10 rounded-2xl border border-slate-700 bg-slate-900 p-8">

          <p className="font-semibold text-cyan-400">
            Resource #{resource.id}
          </p>

          <h1 className="mt-5 text-3xl font-bold md:text-4xl">
            {resource.title}
          </h1>

          <div className="my-6 h-px bg-slate-700"></div>

          <h2 className="mb-3 text-xl font-semibold">
            Description
          </h2>

          <p className="leading-8 text-slate-400">
            {resource.body}
          </p>

          <p className="mt-8 text-sm text-slate-500">
            Published by User #{resource.userId}
          </p>

        </div>

      </div>

    </main>
  );
}
