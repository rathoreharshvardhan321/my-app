export default function AboutLoading() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6" aria-busy="true">
      <div className="animate-pulse space-y-6">
        <div className="h-12 w-1/3 rounded-lg bg-white/10" />
        <div className="h-4 w-full max-w-xl rounded bg-white/5" />
        <div className="mt-12 grid gap-6 sm:grid-cols-3">
          <div className="h-40 rounded-2xl bg-white/5" />
          <div className="h-40 rounded-2xl bg-white/5" />
          <div className="h-40 rounded-2xl bg-white/5" />
        </div>
      </div>
    </div>
  );
}
