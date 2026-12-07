import { useState } from "react";
import Mark, { Chevrons } from "./Mark.jsx";
import { Fade, Words } from "../anim.jsx";

export function FinalCta() {
  const [email, setEmail] = useState("");
  const [sent, setSent] = useState(false);
  const submit = (e) => {
    e.preventDefault();
    if (!/^\S+@\S+\.\S+$/.test(email)) return;
    setSent(true);
  };
  return (
    <section className="final" id="start">
      <div className="wrap final-grid">
        <Fade className="card brand-card">
          <div className="bc-brand">
            <Mark size={22} />
            <span>Flowline</span>
          </div>
          <Chevrons className="bc-chev" />
          <p className="bc-line">Automation for the work that lives between your tools.</p>
          <div className="bc-foot">
            <span className="mono">stay in touch</span>
            <div className="socials">
              {["in", "x", "gh", "dc"].map((s) => (
                <a key={s} href="#start" className="mono" aria-label={s}>
                  {s}
                </a>
              ))}
            </div>
          </div>
        </Fade>
        <Fade className="cta-card" delay={0.1}>
          <span className="mono">what now</span>
          <Words as="h2" className="cta-title" step={0.06}>
            {["Pick the task you ", <em key="h">hate</em>, " most."]}
          </Words>
          <p>Bring one job nobody enjoys doing by hand. If Flowline cannot run it by the end of the trial, we will tell you so.</p>
          <form className="cta-form" onSubmit={submit}>
            {sent ? (
              <span className="cta-done">You are in. Check your inbox for the next step.</span>
            ) : (
              <>
                <input type="email" required placeholder="Work email" value={email} onChange={(e) => setEmail(e.target.value)} aria-label="Work email" />
                <button type="submit">Start free</button>
              </>
            )}
          </form>
        </Fade>
      </div>
    </section>
  );
}

export function Footer() {
  const cols = [
    ["product", ["Canvas", "Apps", "Run history", "Pricing"]],
    ["learn", ["Docs", "Templates", "Changelog", "Status"]],
    ["company", ["About", "Careers", "Security", "Contact"]],
    ["legal", ["Privacy", "Terms", "Cookies"]],
  ];
  return (
    <footer className="footer">
      <div className="wrap">
        <div className="ft-status mono">
          <span><i className="dot-l" /> all systems normal</span>
          <span><i className="dot-l" /> 99% pass on the first attempt</span>
          <span><i className="dot-l" /> three regions, no cross border hops</span>
        </div>
        <div className="ft-main">
          <div className="ft-brand">
            <div className="bc-brand">
              <Mark size={20} />
              <span>Flowline Labs</span>
            </div>
            <p>Independent, profitable, and boring on purpose since 2024.</p>
            <span className="mono cap">SOC 2 Type II / audit log / data residency</span>
          </div>
          <div className="ft-cols">
            {cols.map(([h, items]) => (
              <div key={h}>
                <span className="mono cap">{h}</span>
                {items.map((it) => (
                  <a key={it} href="#top">{it}</a>
                ))}
              </div>
            ))}
          </div>
        </div>
        <div className="ft-bottom mono">
          <span>2026, all rights reserved</span>
          <span>built in Lisbon and Kraków</span>
        </div>
      </div>
    </footer>
  );
}
