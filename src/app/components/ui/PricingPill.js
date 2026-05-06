/** Shared course fee chip — used on home, courses list, and detail hero. */
export default function PricingPill({ accent, badge, suffix, size = "sm" }) {
  const isLightAccent =
    typeof accent === "string" &&
    (accent.includes("/20") ||
      accent.includes("/25") ||
      accent.includes("100") ||
      accent.includes("200"));
  const textBase = isLightAccent ? "text-slate-900 ring-slate-200/80" : "text-white ring-white/10";
  const suffixTone = isLightAccent ? "text-slate-700" : "text-white/90";
  const sizeCls =
    size === "lg"
      ? "px-5 py-3 text-base rounded-2xl"
      : "px-3 py-2 text-xs rounded-full";

  return (
    <div
      className={`inline-flex max-w-full flex-col gap-0.5 bg-gradient-to-r font-bold ring-1 sm:inline-flex sm:flex-row sm:items-baseline sm:gap-1.5 ${sizeCls} ${accent} ${textBase}`}
    >
      <span className={size === "lg" ? "text-lg" : ""}>{badge}</span>
      {suffix ? (
        <span
          className={`font-normal ${suffixTone} ${size === "lg" ? "text-sm" : "text-[11px] sm:text-xs"}`}
        >
          {suffix}
        </span>
      ) : null}
    </div>
  );
}
