
"use client";

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-slate-950 px-6 text-center text-white">
      <h1 className="mb-4 text-3xl font-bold">
        Something went wrong!
      </h1>

      <p className="mb-6 text-slate-400">
        {error.message || "An unexpected error occurred."}
      </p>

      <button
        onClick={() => reset()}
        className="rounded-lg bg-cyan-500 px-6 py-3 font-semibold text-slate-950 hover:bg-cyan-400"
      >
        Try Again
      </button>
    </main>
  );
}
