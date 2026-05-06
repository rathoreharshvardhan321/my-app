import { GradientLink } from "./components/ui/GradientLink";

export const metadata = {
  title: "Page not found",
  description: "The page you are looking for does not exist.",
};

export default function NotFound() {
  return (
    <div className="mx-auto flex min-h-[60vh] max-w-lg flex-col items-center justify-center px-4 py-20 text-center">
      <p className="font-display text-7xl font-black leading-none text-gradient sm:text-8xl">404</p>
      <h1 className="mt-6 font-display text-2xl font-bold tracking-tight text-slate-900">
        Page not found
      </h1>
      <p className="mt-3 max-w-sm text-sm leading-relaxed text-slate-600">
        That link may be outdated, or the page was moved. Head back home or browse courses.
      </p>
      <div className="mt-10 flex flex-wrap justify-center gap-3">
        <GradientLink href="/">Back to home</GradientLink>
        <GradientLink href="/courses" variant="secondary">
          View courses
        </GradientLink>
      </div>
    </div>
  );
}
