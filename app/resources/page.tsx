
import { getResources } from "../lib/resources";
import ResourceCard from "../components/ResourceCard";

export default async function ResourcesPage() {
  const resources = await getResources();

  return (
    <main className="min-h-screen bg-slate-950 px-6 py-16">
      <div className="mx-auto max-w-7xl">

        <div className="mb-12 text-center">
          <h1 className="text-4xl font-bold text-white md:text-5xl">
            Explore Resources
          </h1>

          <p className="mx-auto mt-4 max-w-2xl text-slate-400">
            Discover useful articles, tutorials, and learning resources.
          </p>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {resources.length > 0 ? (
  resources.map((resource) => (
    <ResourceCard
      key={resource.id}
      resource={resource}
    />
  ))
) : (
  <div className="col-span-full py-16 text-center">
    <h2 className="text-2xl font-bold text-white">
      No Resources Found
    </h2>

    <p className="mt-3 text-slate-400">
      There are currently no resources available.
      Please check again later.
    </p>
  </div>
)}
        </div>

      </div>
    </main>
  );
}
