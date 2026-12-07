export function Chevrons({ className = "" }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M5.5 5.5 11.5 12l-6 6.5" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" opacity="0.55" />
      <path d="M11.5 5.5 17.5 12l-6 6.5" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export default function Mark({ size = 22 }) {
  return (
    <span className="mark" style={{ width: size, height: size }}>
      <Chevrons />
    </span>
  );
}
