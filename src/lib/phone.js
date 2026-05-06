/** Digits only for tel: links */
export function phoneDigits(tel) {
  if (tel == null || tel === "") return "";
  return String(tel).replace(/\D/g, "");
}

export function telHref(tel) {
  const d = phoneDigits(tel);
  return d ? `tel:${d}` : "#";
}

/**
 * Readable Indian mobile from E.164 (+91…) or 10-digit local.
 * Example: +919891002704 → +91 98910 02 704 (spaces between groups, including around 00).
 */
export function formatPhoneDisplayFromTel(tel) {
  if (tel == null || tel === "") return "";
  const d = phoneDigits(tel);
  if (d.length === 12 && d.startsWith("91")) {
    const n = d.slice(2);
    return `+91 ${n.slice(0, 5)} ${n.slice(5, 7)} ${n.slice(7)}`;
  }
  if (d.length === 10) {
    return `${d.slice(0, 5)} ${d.slice(5, 7)} ${d.slice(7)}`;
  }
  return String(tel).trim();
}
