/** Distinct from WhatsApp — enrollment / admission cue (graduation cap). */
export default function EnrollIcon({ className = "h-5 w-5" }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" aria-hidden>
      <path
        d="M4.5 10.5 12 7l7.5 3.5L12 14 4.5 10.5Zm0 0V16M19.5 10.5V16"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M6 16v1.25c0 1 4 2.75 6 2.75s6-1.75 6-2.75V16"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
