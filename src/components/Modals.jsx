import { useEffect, useRef } from "react";

export function Modal({ open, title, onClose, children, wide }) {
  const ref = useRef(null);

  useEffect(() => {
    if (!open) return undefined;
    const prev = document.activeElement;
    const node = ref.current;
    const focusable = node?.querySelector("button, input, a");
    focusable?.focus();
    const onKey = (e) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      if (prev && prev.focus) prev.focus();
    };
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div className="modal-root" role="presentation" onMouseDown={onClose}>
      <div
        className={`modal ${wide ? "modal-wide" : ""}`}
        role="dialog"
        aria-modal="true"
        aria-label={title}
        ref={ref}
        onMouseDown={(e) => e.stopPropagation()}
      >
        <button className="modal-x" type="button" onClick={onClose} aria-label="Close">
          ×
        </button>
        {children}
      </div>
    </div>
  );
}

export function StartModal({ open, onClose, plan }) {
  const submit = (e) => {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const email = String(data.get("email") || "").trim();
    const subject = encodeURIComponent(plan ? `Flowline ${plan}` : "Start free");
    const body = encodeURIComponent(
      `Work email: ${email}\nPlan: ${plan || "not chosen"}\n\nThe handoff I want gone:`
    );
    window.location.href = `mailto:info@flowline.com?subject=${subject}&body=${body}`;
    onClose();
  };

  return (
    <Modal open={open} onClose={onClose} title="Start free">
      <p className="eyebrow">start free</p>
      <h3>Fourteen days on the real workflow.</h3>
      <p className="modal-copy">
        No card. No intro call. Flowline writes back from info@flowline.com and stands up the
        first handoff with you.
        {plan ? ` This note is tagged ${plan}.` : ""}
      </p>
      <form onSubmit={submit} className="modal-form">
        <label>
          Work email
          <input name="email" type="email" required placeholder="you@company.com" autoComplete="email" />
        </label>
        <button className="btn btn-lime" type="submit">
          Start free
        </button>
      </form>
    </Modal>
  );
}

const BUILD_STEPS = [
  { t: "00:00", label: "Refund created", detail: "stripe · $6,400 · Northwind" },
  { t: "00:01", label: "Amount over 5000", detail: "condition true · branch taken" },
  { t: "00:02", label: "Ask finance", detail: "waiting on a yes · #finance" },
  { t: "00:03", label: "Approved", detail: "Dana · 26 min" },
  { t: "00:04", label: "Log to warehouse", detail: "postgres · 129 ms" },
];

export function BuildModal({ open, onClose }) {
  return (
    <Modal open={open} onClose={onClose} title="Watch a build" wide>
      <p className="eyebrow">watch a build · 2 minutes</p>
      <h3>Refunds over 5000, played back.</h3>
      <p className="modal-copy">
        A shortened pass of the same run on the hero. The full recording is two minutes. The path
        is the one finance already approved.
      </p>
      <ol className="build-steps">
        {BUILD_STEPS.map((step, i) => (
          <li key={step.label} style={{ animationDelay: `${i * 0.45}s` }}>
            <span>{step.t}</span>
            <strong>{step.label}</strong>
            <em>{step.detail}</em>
          </li>
        ))}
      </ol>
    </Modal>
  );
}
