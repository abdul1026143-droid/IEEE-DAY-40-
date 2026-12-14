
export default function Loading() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-slate-950 text-white">
      <div className="text-center">
        <div className="mx-auto mb-5 h-12 w-12 animate-spin rounded-full border-4 border-slate-700 border-t-cyan-400"></div>

        <h2 className="text-xl font-semibold">
          Loading Resources...
        </h2>
      </div>
    </main>
  );
}
