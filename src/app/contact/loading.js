export default function ContactLoading() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6" aria-busy="true">
      <div className="animate-pulse space-y-8">
        <div className="h-12 w-2/3 max-w-md rounded-lg bg-white/10" />
        <div className="grid gap-12 lg:grid-cols-2">
          <div className="h-80 rounded-2xl bg-white/5" />
          <div className="h-80 rounded-2xl bg-white/5" />
        </div>
      </div>
    </div>
  );
}
