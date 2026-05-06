import Link from "next/link";

/** Page title block with optional breadcrumbs (last crumb = current page, not linked). */
export default function PageHeader({ title, eyebrow, description, crumbs, variant = "dark" }) {
  const isLight = variant === "light";
  const crumbLink = isLight ? "text-[#b23626]/90 hover:text-[#8f2b1f]" : "text-cyan-500/90 hover:text-cyan-400";
  const crumbActive = isLight ? "text-slate-700" : "text-slate-400";
  const crumbSep = isLight ? "text-slate-600" : "text-slate-600";
  const eyebrowCls = isLight
    ? "text-xs font-semibold uppercase tracking-[0.25em] text-[#c23b2a]/90"
    : "text-xs font-semibold uppercase tracking-[0.25em] text-violet-300/90";
  const titleCls = isLight
    ? "font-display text-4xl font-extrabold text-slate-900 sm:text-5xl"
    : "font-display text-4xl font-extrabold text-white sm:text-5xl";
  const descCls = isLight ? "mt-4 max-w-2xl text-lg leading-relaxed text-slate-700" : "mt-4 max-w-2xl text-lg leading-relaxed text-slate-400";

  return (
    <header className="relative">
      {crumbs?.length ? (
        <nav aria-label="Breadcrumb" className="mb-6">
          <ol className={`flex flex-wrap items-center gap-2 text-sm ${isLight ? "text-slate-600" : "text-slate-500"}`}>
            {crumbs.map((c, i) => (
              <li key={`${c.href}-${i}`} className="flex max-w-[min(100%,280px)] items-center gap-2">
                {i > 0 ? <span aria-hidden className={crumbSep}>/</span> : null}
                {i === crumbs.length - 1 ? (
                  <span className={`truncate font-medium ${crumbActive}`}>{c.label}</span>
                ) : (
                  <Link href={c.href} className={crumbLink}>
                    {c.label}
                  </Link>
                )}
              </li>
            ))}
          </ol>
        </nav>
      ) : null}
      {eyebrow ? (
        <p className={eyebrowCls}>
          {eyebrow}
        </p>
      ) : null}
      <h1 className={titleCls}>{title}</h1>
      {description ? (
        <p className={descCls}>{description}</p>
      ) : null}
    </header>
  );
}
