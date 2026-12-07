import { SectionHead } from "./Features.jsx";
import { Fade, Count, useEnter } from "../anim.jsx";

function Spark() {
  const [ref, on] = useEnter("top 85%");
  const pts = [0, 4, 3, 7, 6, 10, 9, 13, 12, 16, 15, 18, 17, 21, 20, 24, 23, 27, 26, 30];
  const d = pts.map((v, i) => `${i === 0 ? "M" : "L"}${(i / (pts.length - 1)) * 270} ${40 - v * 1.2}`).join(" ");
  return (
    <svg ref={ref} className={`spark ${on ? "in" : ""}`} viewBox="0 -6 274 52" preserveAspectRatio="none" aria-hidden="true">
      <defs>
        <linearGradient id="spk" x1="0" x2="1">
          <stop offset="0" stopColor="#bff346" stopOpacity="0.35" />
          <stop offset="1" stopColor="#bff346" />
        </linearGradient>
      </defs>
      <path d={d} pathLength="1" className="spark-line" />
      <circle cx="270" cy={40 - 30 * 1.2} r="2.6" className="spark-dot" />
      <path d="M270 4 V46" className="spark-tick" />
    </svg>
  );
}

function Meter() {
  const [ref, on] = useEnter("top 85%");
  return (
    <div ref={ref} className={`meter ${on ? "in" : ""}`}>
      {Array.from({ length: 14 }).map((_, i) => (
        <i key={i} className={i < 11 ? "lit" : ""} style={{ "--d": `${0.15 + i * 0.07}s`, "--k": i / 11 }} />
      ))}
    </div>
  );
}

function Bar() {
  const [ref, on] = useEnter("top 85%");
  return (
    <div ref={ref} className={`pbar ${on ? "in" : ""}`}>
      <i />
    </div>
  );
}

export default function Numbers() {
  const quotes = [
    ["We killed four scripts nobody wanted to own and a spreadsheet that had been lying to us.", "Marta Silvani", "head of operations, Fielder"],
    ["Finance stopped asking me for the weekly export. It just lands in the channel now.", "Owen Brandt", "data lead, Cassette"],
    ["What sold my team was the log. When something breaks we see the exact payload.", "Tom Ekelund", "cto, Bright Coast"],
  ];
  return (
    <section className="numbers">
      <SectionHead
        badge="case studies"
        title={["Numbers we did ", <em key="n">not</em>, " have to explain away."]}
        side="Counted across every account, including the ones that churned. An honest average, not a best case."
      />
      <div className="wrap"><hr className="rule" /></div>
      <div className="wrap num-grid">
        <Fade className="num">
          <span className="mono cap">volume</span>
          <span className="num-big"><Count to={62000} duration={2.2} /></span>
          <span className="mono cap">runs handled on an average weekday</span>
          <Spark />
          <Fade as="span" className="mono pill" delay={1.6}>up 18% since March</Fade>
        </Fade>
        <Fade className="num" delay={0.1}>
          <span className="mono cap">time back</span>
          <span className="num-big"><Count to={11} duration={2.2} /></span>
          <span className="mono cap">hours a week given back per person</span>
          <Meter />
          <Fade as="span" className="mono pill" delay={1.8}>measured across 1,400 teams</Fade>
        </Fade>
        <Fade className="num" delay={0.2}>
          <span className="mono cap">first attempt</span>
          <span className="num-big"><Count to={98} duration={2.2} suffix="%" /></span>
          <span className="mono cap">of runs finish on the first attempt</span>
          <Bar />
        </Fade>
      </div>
      <div className="wrap quote-grid">
        {quotes.map(([q, n, r], i) => (
          <Fade className="quote" key={n} delay={0.1 * i}>
            <i className="q-dash" />
            <p>{q}</p>
            <b>{n}</b>
            <span className="mono cap">{r}</span>
          </Fade>
        ))}
      </div>
    </section>
  );
}
