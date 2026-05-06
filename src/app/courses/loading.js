export default function CoursesLoading() {
  return (
    <div className="relative mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24" aria-busy="true">
      <div className="animate-pulse space-y-4">
        <div className="h-12 w-1/2 max-w-sm rounded-lg bg-white/10" />
        <div className="h-5 w-2/3 max-w-xl rounded bg-white/5" />
        <div className="mt-12 grid gap-6 sm:grid-cols-2">
          {[1, 2, 3, 4].map((i) => (
            <div key={i} className="h-48 rounded-2xl bg-white/5 ring-1 ring-white/5" />
          ))}
        </div>
      </div>
    </div>
  );
}
