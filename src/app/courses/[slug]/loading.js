export default function CourseDetailLoading() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-16 sm:px-6 sm:py-24" aria-busy="true">
      <div className="animate-pulse space-y-6">
        <div className="h-4 w-32 rounded bg-white/10" />
        <div className="h-14 w-48 rounded-2xl bg-violet-500/20" />
        <div className="h-10 w-full max-w-lg rounded-lg bg-white/10" />
        <div className="h-24 w-full rounded-xl bg-white/5" />
        <div className="h-32 w-full rounded-2xl bg-white/5" />
      </div>
    </div>
  );
}
