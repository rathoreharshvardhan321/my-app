export default function Loading() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-24 sm:px-6" aria-busy="true" aria-label="Loading">
      <div className="animate-pulse space-y-8">
        <div className="h-10 w-2/3 max-w-md rounded-lg bg-white/10" />
        <div className="h-5 w-full max-w-xl rounded bg-white/5" />
        <div className="grid gap-4 sm:grid-cols-3">
          <div className="h-28 rounded-2xl bg-white/5" />
          <div className="h-28 rounded-2xl bg-white/5" />
          <div className="h-28 rounded-2xl bg-white/5" />
        </div>
      </div>
    </div>
  );
}
