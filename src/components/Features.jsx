import { useEffect, useState } from "react";
import { Words, Fade, Scramble, Count, useEnter } from "../anim.jsx";
import Mark from "./Mark.jsx";

export function SectionHead({ badge, title, side, id, wide }) {
  return (
    <div className={`sec-head wrap ${wide ? "wide" : ""}`} id={id}>
      <div>
        <Fade className="badge mono-ish">
          <i className="dot-l" /> {badge}
        </Fade>
        <Words as="h2" className="sec-title" step={0.07}>
          {title}
        </Words>
      </div>
      <Words as="p" className="sec-side" step={0.025} delay={0.25}>
        {side}
      </Words>
    </div>
  );
}

function Check() {
  return (
    <svg width="11" height="11" viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M2.5 6.5 5 9l4.5-6" />
    </svg>
  );
}

function RunCard() {
  const [ref, on] = useEnter("top 80%");
  const rows = [
    { n: "read refund", left: 0, w: 120, ms: 120, cls: "lime" },
    { n: "check amount", left: 120, w: 8, ms: 8, cls: "white" },
    { n: "branch, over 5000", left: 128, w: 3, ms: 1, cls: "white" },
  ];
  const [done, setDone] = useState(false);
  useEffect(() => {
    if (!on) return;
    const t = setTimeout(() => setDone(true), 2300);
    return () => clearTimeout(t);
  }, [on]);
  return (
    <div ref={ref} className={`card run-card ${on ? "in" : ""}`}>
      <div className="rc-head">
        <span className="mono">run 41982</span>
        <span className={`mono rc-done ${done ? "show" : ""}`}>finished in 129 ms</span>
      </div>
      <div className="rc-rows">
        {rows.map((r, i) => (
          <div className="rc-row" key={r.n} style={{ "--d": `${0.2 + i * 0.55}s` }}>
            <span className="rc-ico">
              <Check />
            </span>
            <span className="mono rc-name">{r.n}</span>
            <span className="rc-track">
              <i className={`rc-bar ${r.cls}`} style={{ left: `${(r.left / 200) * 100}%`, "--w": `${Math.max((r.w / 200) * 100, 1.2)}%` }} />
            </span>
            <span className="mono rc-ms">{on ? <Count to={r.ms} duration={0.6} delay={0.2 + i * 0.55} /> : 0} ms</span>
          </div>
        ))}
        <div className="rc-row wait" style={{ "--d": "1.9s" }}>
          <span className="rc-ico">
            <svg width="11" height="11" viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="1.3" aria-hidden="true">
              <circle cx="6" cy="6" r="4.6" />
              <path d="M6 3.5V6l1.6 1.2" strokeLinecap="round" />
            </svg>
          </span>
          <span className="mono rc-name">ask finance</span>
          <span className="rc-track">
            <i className="rc-bar hatch" style={{ left: "65%", "--w": "11%" }} />
          </span>
          <span className="mono rc-ms">on Dana</span>
        </div>
      </div>
      <div className="rc-axis mono">
        {[0, 50, 100, 150, 200].map((v) => (
          <span key={v}>{v === 200 ? "200 ms" : v}</span>
        ))}
      </div>
    </div>
  );
}

function SlackCard() {
  const [ref, on] = useEnter("top 80%");
  const [stage, setStage] = useState(0);
  const [mins, setMins] = useState(26);
  useEffect(() => {
    if (!on) return;
    const a = setTimeout(() => setStage(1), 700);
    const b = setTimeout(() => setStage(2), 1500);
    const c = setTimeout(() => setMins(27), 4200);
    return () => [a, b, c].forEach(clearTimeout);
  }, [on]);
  return (
    <div ref={ref} className={`card slack-card ${on ? "in" : ""} stage-${stage}`}>
      <div className="sl-head">
        <span>#finance</span>
        <span className="mono muted">today</span>
      </div>
      <div className="sl-typing" aria-hidden="true">
        <i /><i /><i />
      </div>
      <div className="sl-msg">
        <div className="sl-meta">
          <Mark size={20} />
          <b>Flowline</b>
          <span className="mono muted sl-time">9:41</span>
        </div>
        <p className="sl-text">Refund of 6,400 for Northwind is over your limit. Send it?</p>
        <div className="sl-quote">
          <span className="mono muted">amount</span>
          <span>6,400 USD</span>
          <span className="mono muted">customer</span>
          <span>Northwind</span>
          <span className="mono muted">rule</span>
          <span className="big">over 5,000 needs a human</span>
        </div>
        <div className="sl-actions">
          <button className="sl-btn ok" type="button">
            <Check /> Approve
          </button>
          <button className="sl-btn" type="button">
            <svg width="9" height="9" viewBox="0 0 10 10" aria-hidden="true">
              <rect x="1.5" y="1" width="2.2" height="8" fill="currentColor" />
              <rect x="6.3" y="1" width="2.2" height="8" fill="currentColor" />
            </svg>
            Hold
          </button>
          <span className="mono muted sl-wait">waiting {mins} min</span>
        </div>
      </div>
    </div>
  );
}

function BarsCard() {
  const [ref, on] = useEnter("top 82%");
  const days = [
    ["mon", 0.28], ["tue", 0.36], ["wed", 0.5], ["thu", 0.64], ["fri", 0.76], ["sat", 0.9],
  ];
  return (
    <div ref={ref} className={`card bars-card ${on ? "in" : ""}`}>
      <div className="bc-head mono">
        <span className="muted">runs per weekday</span>
        <span>{on ? <Count to={62000} duration={1.6} /> : 0} average</span>
      </div>
      <div className="bc-stage">
        {days.map(([d, h], i) => (
          <div key={d} className={`iso ${d === "sat" ? "hot" : ""}`} style={{ "--h": h, "--i": i }}>
            <div className="iso-col">
              <span className="iso-lid" />
              <span className="iso-box">
                <i className="f-top" />
                <i className="f-left" />
                <i className="f-right" />
              </span>
            </div>
            <span className="mono iso-day">{d}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

function FeatureRow({ num, title, text, children, flip }) {
  return (
    <div className={`feat wrap ${flip ? "flip" : ""}`}>
      <div className="feat-copy">
        <Scramble text={num} className="mono feat-num" />
        <Words as="h3" className="feat-title" step={0.05}>
          {title}
        </Words>
        <Fade as="p" className="feat-text" delay={0.2}>
          {text}
        </Fade>
      </div>
      <div className="feat-vis">{children}</div>
    </div>
  );
}

export default function Features() {
  return (
    <section className="features" id="how">
      <SectionHead
        badge="how it works"
        title={["Most of a process is ", <em key="g">glue</em>, "."]}
        side="Copy this into that. Check it went through. Ask Dana if it is fine. Flowline takes the glue and leaves you the decisions."
      />
      <div className="wrap"><hr className="rule" /></div>
      <FeatureRow num="01" title="One canvas, every branch" text={<>Drop a trigger, add a condition, split the path.<br />A step that fails at 3am is retried four times.</>}>
        <RunCard />
      </FeatureRow>
      <div className="wrap"><hr className="rule" /></div>
      <FeatureRow flip num="02" title="Approvals where people already are" text={<>Send a step to Slack, get a yes or a no, keep moving.<br />Nobody learns another dashboard.</>}>
        <SlackCard />
      </FeatureRow>
      <div className="wrap"><hr className="rule" /></div>
      <FeatureRow num="03" title="Every run is on the record" text={<>Inputs, outputs and timings for 90 days.<br />Replay any run before you trust it with money.</>}>
        <BarsCard />
      </FeatureRow>
    </section>
  );
}
