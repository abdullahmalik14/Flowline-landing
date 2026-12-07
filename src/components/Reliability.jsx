import { SectionHead } from "./Features.jsx";
import { Fade, Type, Count, useEnter } from "../anim.jsx";
import { Chevrons } from "./Mark.jsx";

function Runtime() {
  const [ref, on] = useEnter("top 80%");
  return (
    <div ref={ref} className={`rt-stage ${on ? "in" : ""}`}>
      <svg className="rt-lines" viewBox="0 0 400 200" preserveAspectRatio="none" aria-hidden="true">
        <path d="M70 120 H330" className="rt-solid" />
        <path d="M120 60 C150 70, 170 100, 200 120" className="rt-dash" />
        <path d="M280 60 C250 70, 230 100, 200 120" className="rt-dash" />
        <circle r="2.6" className="rt-pulse"><animateMotion dur="2.4s" repeatCount="indefinite" path="M70 120 H330" /></circle>
        <circle r="2.6" className="rt-pulse"><animateMotion dur="3.1s" repeatCount="indefinite" path="M280 60 C250 70, 230 100, 200 120" /></circle>
        <circle r="2.6" className="rt-pulse"><animateMotion dur="2.8s" begin="0.8s" repeatCount="indefinite" path="M120 60 C150 70, 170 100, 200 120" /></circle>
      </svg>
      <div className="rt-node" style={{ left: "29%", top: "26%" }}><span className="mono">ST</span><em className="mono">stripe</em></div>
      <div className="rt-node" style={{ left: "71%", top: "26%" }}><span className="mono">PG</span><em className="mono">postgres</em></div>
      <div className="rt-node" style={{ left: "16%", top: "60%" }}><span className="mono">SL</span><em className="mono">slack</em></div>
      <div className="rt-node" style={{ left: "84%", top: "60%" }}><span className="mono">HS</span><em className="mono">hubspot</em></div>
      <div className="rt-glow" />
      <div className="hub-slot">
        <span className="hub"><Chevrons /></span>
      </div>
    </div>
  );
}

function Regions() {
  const [ref, on] = useEnter("top 80%");
  const rows = [
    ["eu-central-1", "Frankfurt", 46, true],
    ["us-east-1", "Virginia", 38],
    ["ap-southeast-2", "Sydney", 16],
  ];
  return (
    <div ref={ref} className={`regions ${on ? "in" : ""}`}>
      {rows.map(([code, city, pct, hot], i) => (
        <div className="rg-row" key={code} style={{ "--d": `${0.2 + i * 0.25}s`, "--w": `${pct}%` }}>
          <div>
            <span className="mono rg-code">{code}</span>
            <span className="rg-city">{city}</span>
          </div>
          <span className={`rg-track ${hot ? "hot" : ""}`}>
            <i />
          </span>
          <span className="mono rg-pct">{on ? <Count to={pct} duration={1.2} delay={0.2 + i * 0.25} /> : 0}%</span>
        </div>
      ))}
    </div>
  );
}

export default function Reliability() {
  return (
    <section className="reliability">
      <SectionHead
        badge="reliability"
        title={[<em key="b">Boring</em>, " in the ways that matter."]}
        side="Credentials, retries, rate limits, residency. The parts nobody shows off, and the parts that decide the year."
      />
      <div className="wrap rel-grid">
        <Fade className="card rel-card">
          <h3 className="rel-title">One runtime, every app</h3>
          <p className="rel-text">Flowline holds the credentials, retries and rate limits, so a step behaves the same on Stripe or on the API you wrote last week.</p>
          <Type className="mono cap" text="one runtime, every connection" />
          <Runtime />
          <Type className="mono cap" text="credentials, retries, rate limits, replay" delay={0.6} />
        </Fade>
        <Fade className="card rel-card" delay={0.12}>
          <h3 className="rel-title">Runs where your data lives</h3>
          <p className="rel-text">Pick Frankfurt, Virginia or Sydney. Payloads and logs stay in the region you chose, and the audit trail says so in writing.</p>
          <Type className="mono cap" text="where runs executed, last 24 hours" />
          <Regions />
          <div className="rg-foot">
            <svg width="10" height="11" viewBox="0 0 10 11" fill="none" stroke="currentColor" strokeWidth="1.2" aria-hidden="true">
              <rect x="1" y="4.5" width="8" height="6" rx="1" />
              <path d="M3 4.5V3a2 2 0 0 1 4 0v1.5" />
            </svg>
            <Type className="mono cap" text="a payload never leaves the lane it started in" delay={0.6} />
          </div>
        </Fade>
      </div>
    </section>
  );
}
