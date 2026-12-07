import { useState } from "react";
import { SectionHead } from "./Features.jsx";
import { Fade } from "../anim.jsx";
import { scrollToId } from "../scroll.js";

const PLANS = [
  { name: "Starter", price: 29, runs: 3000, feats: ["3,000 runs a month", "10 workflows", "7 days of run history", "email support"], cta: "Start free" },
  { name: "Team", price: 89, runs: 30000, feats: ["30,000 runs a month", "unlimited workflows", "90 days of run history", "Slack approvals and code steps"], cta: "Start free", pick: true },
  { name: "Scale", price: 290, runs: 300000, feats: ["300,000 runs a month", "single sign on and audit log", "1 year of run history", "named engineer, 4 hour response"], cta: "Talk to us" },
];

function Check() {
  return (
    <svg width="11" height="11" viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M2.5 6.5 5 9l4.5-6" />
    </svg>
  );
}

export default function Pricing() {
  const [v, setV] = useState(50); // 0..100 on a log scale from 3k to 300k
  const runs = Math.round(3000 * Math.pow(100, v / 100) / 1000) * 1000;
  const plan = runs <= 3000 ? PLANS[0] : runs <= 30000 ? PLANS[1] : PLANS[2];
  const go = (e) => {
    e.preventDefault();
    scrollToId("#start");
  };
  return (
    <section className="pricing" id="pricing">
      <SectionHead
        badge="pricing"
        title={["You pay for runs, not ", <em key="s">for seats</em>, "."]}
        side="Invite the whole company on any plan. Nobody should ask permission to automate their own job."
      />
      <div className="wrap">
        <Fade className="card estimate">
          <div className="est-l">
            <span className="mono cap">estimate</span>
            <h3>How many runs do you expect a month?</h3>
            <div className="slider" style={{ "--v": `${v}%` }}>
              <input type="range" min="0" max="100" step="1" value={v} onChange={(e) => setV(+e.target.value)} aria-label="Runs per month" />
              <span className="sl-fill" />
              <span className="sl-knob" />
            </div>
            <div className="sl-ticks mono">
              <span className={v < 25 ? "on" : ""}>3,000</span>
              <span className={v >= 25 && v < 75 ? "on" : ""}>30,000</span>
              <span className={v >= 75 ? "on" : ""}>300,000</span>
            </div>
          </div>
          <div className="est-r">
            <span className="mono cap">your plan</span>
            <b className="est-plan">{plan.name}</b>
            <p className="est-price">
              <span>${plan.price}</span>
              <em className="mono">a month</em>
            </p>
            <span className="mono cap est-inc">{runs.toLocaleString("en-US")} runs included</span>
            <a href="#start" className="btn btn-lime btn-block glow" onClick={go}>Start free</a>
          </div>
        </Fade>
        <div className="plans">
          {PLANS.map((p, i) => (
            <Fade key={p.name} className={`card plan ${p.pick ? "pick" : ""} ${plan.name === p.name ? "current" : ""}`} delay={0.08 * i}>
              <div className="plan-top">
                <span className="plan-name">{p.name}</span>
                {p.pick && <span className="mono pick-chip">most picked</span>}
              </div>
              <span className="plan-price">${p.price}</span>
              <span className="mono cap">a month</span>
              <ul>
                {p.feats.map((f) => (
                  <li key={f}>
                    <Check /> {f}
                  </li>
                ))}
              </ul>
              <a href="#start" className={`btn btn-block ${p.pick ? "btn-lime" : "btn-dark"}`} onClick={go}>
                {p.cta}
              </a>
            </Fade>
          ))}
        </div>
      </div>
    </section>
  );
}
