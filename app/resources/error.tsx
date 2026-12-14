
"use client";

export default function ResourcesError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-slate-950 px-6 text-center text-white">
      <h1 className="text-3xl font-bold">
        Something went wrong!
      </h1>

      <p className="my-4 text-slate-400">
        {error.message || "Unable to load resources."}
      </p>

      <button
        onClick={() => reset()}
        className="rounded-lg bg-cyan-500 px-6 py-3 font-semibold text-slate-950"
      >
        Try Again
      </button>
    </main>
  );
}
