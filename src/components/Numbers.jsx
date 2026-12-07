import { useEffect, useRef, useState } from "react";

const QUOTES = [
  {
    key: "volume",
    label: "volume",
    value: 62400,
    format: (n) => n.toLocaleString("en-US"),
    caption: "runs handled on an average weekday",
    quote: "We killed four scripts nobody wanted to own and a spreadsheet that had been lying to us.",
    name: "Marta Silvani",
    role: "Head of operations, Fielder",
  },
  {
    key: "time",
    label: "time back",
    value: 11,
    format: (n) => String(n),
    caption: "hours a week given back per person",
    quote: "Finance stopped asking me for the weekly export. It just lands in the channel now.",
    name: "Owen Brandt",
    role: "Data lead, Canso",
  },
  {
    key: "first",
    label: "first attempt",
    value: 99,
    format: (n) => `${n}%`,
    caption: "of runs finish on the first attempt",
    quote: "What sold my team was the log. When something breaks we see the exact payload.",
    name: "Tom Ekelund",
    role: "CTO, Bright Coast",
  },
];

export default function Numbers() {
  const ref = useRef(null);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const el = ref.current;
    if (!el) return undefined;
    let raf = 0;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const io = new IntersectionObserver(
      (entries) => {
        if (!entries.some((e) => e.isIntersecting)) return;
        if (reduced) {
          setProgress(1);
          return;
        }
        const start = performance.now();
        const tick = (now) => {
          const t = Math.min(1, (now - start) / 1600);
          const eased = 1 - Math.pow(1 - t, 3);
          setProgress(eased);
          if (t < 1) raf = requestAnimationFrame(tick);
        };
        raf = requestAnimationFrame(tick);
        io.disconnect();
      },
      { threshold: 0.35 }
    );
    io.observe(el);
    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <section className="band" id="customers" ref={ref}>
      <div className="split head-split reveal">
        <div>
          <p className="badge">
            <i />
            case studies
          </p>
          <h2>
            Numbers we did <em>not</em> have to
            <br />
            explain away.
          </h2>
        </div>
        <p className="aside">
          Counted across every account, including the ones that churned. An honest average, not a
          best case.
        </p>
      </div>

      <div className="stat-grid">
        {QUOTES.map((item) => {
          const shown = Math.round(item.value * progress);
          return (
            <article key={item.key} className="stat">
              <p className="stat-k">{item.label}</p>
              <p className="stat-n">{item.format(shown)}</p>
              <p className="stat-c">{item.caption}</p>
              <StatViz kind={item.key} progress={progress} />
              <blockquote>{item.quote}</blockquote>
              <p className="who">
                <strong>{item.name}</strong>
                <span>{item.role}</span>
              </p>
            </article>
          );
        })}
      </div>
    </section>
  );
}

function StatViz({ kind, progress }) {
  if (kind === "volume") {
    return (
      <svg viewBox="0 0 280 64" className="spark" aria-hidden="true">
        <path
          d="M2 48 C 30 46, 40 30, 70 32 S 120 50, 150 36 200 18, 240 22 270 28, 278 20"
          style={{ strokeDashoffset: 420 - 420 * progress }}
        />
      </svg>
    );
  }
  if (kind === "time") {
    const count = Math.round(11 * progress);
    return (
      <div className="hour-bars" aria-hidden="true">
        {Array.from({ length: 11 }, (_, i) => (
          <i key={i} className={i < count ? "on" : ""} style={{ height: `${18 + ((i * 17) % 22)}px` }} />
        ))}
      </div>
    );
  }
  return (
    <div className="attempt" aria-hidden="true">
      <i style={{ width: `${progress * 99}%` }} />
    </div>
  );
}
