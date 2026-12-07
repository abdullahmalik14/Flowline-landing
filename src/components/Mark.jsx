export function Mark({ size = 28, className = "" }) {
  return (
    <span className={`mark ${className}`} style={{ width: size, height: size }} aria-hidden="true">
      <svg viewBox="0 0 24 24">
        <path d="M6.2 6.2 12 12l-5.8 5.8" />
        <path d="M11.4 6.2 17.2 12l-5.8 5.8" />
      </svg>
    </span>
  );
}

export function Wordmark({ className = "" }) {
  return (
    <span className={`wordmark ${className}`}>
      <Mark />
      <span>Flowline</span>
    </span>
  );
}
