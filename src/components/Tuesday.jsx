import { SectionHead } from "./Features.jsx";
import { Fade, Type, Count, useEnter } from "../anim.jsx";

const DAYS = ["mon", "tue", "wed", "thu", "fri", "sat", "sun"];
const AVATARS = [
  ["#8a7f72", "#d9c3a8", "MS"], ["#6f6a66", "#cfc6bd", "OB"], ["#5b4a3e", "#b48f73", "TE"],
  ["#4d4440", "#a88b77", "JR"], ["#3b2f2c", "#d2a48f", "AN"],
];

function Heat() {
  const [ref, on] = useEnter("top 82%");
  return (
    <div ref={ref} className={`heat ${on ? "in" : ""}`}>
      <div className="heat-y mono">
        <span>09</span><span>11</span><span>13</span><span>15</span>
      </div>
      <div className="heat-cols">
        {DAYS.map((d, c) => (
          <div key={d} className={`heat-col ${c > 4 ? "weekend" : ""} ${d === "tue" ? "today" : ""}`}>
            <div className="heat-cells">
              {Array.from({ length: 8 }).map((_, r) => {
                const empty = (c === 5 && r > 5) || (c === 6 && r > 1);
                const hot = d === "tue" && r === 5;
                return <i key={r} className={`${hot ? "hot" : ""} ${empty ? "empty" : ""}`} style={{ "--d": `${(c * 8 + r) * 0.012}s` }} />;
              })}
            </div>
            <span className="mono heat-day">{d}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

function Ring() {
  const [ref, on] = useEnter("top 82%");
  const r = 36;
  const c = 2 * Math.PI * r;
  return (
    <div ref={ref} className={`ring ${on ? "in" : ""}`}>
      <svg viewBox="0 0 90 90" aria-hidden="true">
        <circle cx="45" cy="45" r={r} className="ring-bg" />
        <circle cx="45" cy="45" r={r} className="ring-fg" style={{ strokeDasharray: c, strokeDashoffset: on ? c * 0.18 : c }} />
      </svg>
      <span className="ring-val"><span>{on ? <Count to={82} duration={1.6} /> : 0}%</span></span>
    </div>
  );
}

function Waves() {
  const [ref, on] = useEnter("top 85%");
  const a = "M0 40 C 40 40, 50 10, 90 10 S 140 40, 180 40 S 230 10, 270 10 S 320 40, 360 40";
  const b = "M0 10 C 40 10, 50 40, 90 40 S 140 10, 180 10 S 230 40, 270 40 S 320 10, 360 10";
  return (
    <svg ref={ref} className={`waves ${on ? "in" : ""}`} viewBox="0 -4 360 58" preserveAspectRatio="none" aria-hidden="true">
      <path d={b} className="wv-grey" pathLength="1" />
      <path d={a} className="wv-lime" pathLength="1" />
      {[67, 135, 225, 293].map((x, i) => (
        <circle key={x} cx={x} cy="25" r="3.6" className="wv-dot" style={{ "--d": `${0.5 + i * 0.25}s` }} />
      ))}
    </svg>
  );
}

function MapDots() {
  const [ref, on] = useEnter("top 85%");
  const dots = [];
  const land = (x, y) =>
    (x > 1 && x < 7 && y > 1 && y < 6) || (x > 5 && x < 9 && y > 5 && y < 10) ||
    (x > 11 && x < 16 && y > 0 && y < 5) || (x > 12 && x < 17 && y > 4 && y < 9) ||
    (x > 16 && x < 26 && y > 0 && y < 6) || (x > 22 && x < 27 && y > 6 && y < 10);
  for (let y = 0; y < 11; y++) for (let x = 0; x < 28; x++) if (land(x, y)) dots.push([x, y]);
  const pins = [["iad", 46, 4, 2], ["fra", 38, 13, 1.5], ["syd", 16, 24, 8]];
  return (
    <div ref={ref} className={`map ${on ? "in" : ""}`}>
      <svg viewBox="0 0 28 11" aria-hidden="true">
        {dots.map(([x, y]) => (
          <circle key={`${x}-${y}`} cx={x + 0.5} cy={y + 0.5} r="0.22" />
        ))}
      </svg>
      {pins.map(([k, v, x, y], i) => (
        <span key={k} className="pin mono" style={{ left: `${((x + 0.5) / 28) * 100}%`, top: `${((y + 0.5) / 11) * 100}%`, "--d": `${0.3 + i * 0.3}s` }}>
          <i />
          <b>{k} {v}%</b>
        </span>
      ))}
    </div>
  );
}

export default function Tuesday() {
  return (
    <section className="tuesday" id="customers">
      <SectionHead
        badge="daily view"
        title={["A ", <em key="t">Tuesday</em>, ", seen from Flowline."]}
        side="The screen people actually keep open: what ran, what is queued, and who still owes an answer."
      />
      <div className="wrap tue-grid">
        <Fade className="card tue-week">
          <div className="tw-head">
            <Type className="mono cap" text="this week, run by run" />
            <span className="mono next-chip">
              <svg width="11" height="11" viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="1.3" aria-hidden="true">
                <circle cx="6" cy="6" r="4.6" />
                <path d="M6 3.5V6l1.6 1.2" strokeLinecap="round" />
              </svg>
              <Type text="next run in 12 min" delay={0.3} />
            </span>
          </div>
          <Heat />
        </Fade>
        <Fade className="card tue-ring" delay={0.1}>
          <Type className="mono cap" text="hands off" />
          <Ring />
          <p className="tr-text">of steps finish without a person in the loop</p>
        </Fade>
        <Fade className="card tue-small" delay={0.05}>
          <Type className="mono cap" text="waiting on people" />
          <div className="avatars">
            {AVATARS.map(([a, b, n], i) => (
              <span key={n} className="av" style={{ "--a": a, "--b": b, "--i": i }}>
                <i />
              </span>
            ))}
          </div>
          <p className="ts-big">
            <b><Count to={3} duration={1} /></b> approvals
          </p>
          <p className="ts-note">Longest wait: 26 minutes, in #finance</p>
        </Fade>
        <Fade className="card tue-small" delay={0.12}>
          <Type className="mono cap" text="failures and recoveries" />
          <Waves />
          <p className="legend mono">
            <span><i className="dot-l" /> recovered</span>
            <span><i className="dot-g" /> failed hard</span>
          </p>
        </Fade>
        <Fade className="card tue-small" delay={0.19}>
          <Type className="mono cap" text="where it ran" />
          <MapDots />
          <p className="ts-note">Every run stays in the region that started it</p>
        </Fade>
      </div>
    </section>
  );
}
