import { useEffect, useRef, useState } from "react";
import { Type, useEnter } from "../anim.jsx";
import { scrollToId } from "../scroll.js";

const NAMES = ["refunds over 5000", "invoice reminder", "weekly export", "refunds over 5000", "new customer sync"];
const MS = ["121 ms", "388 ms", "2.1 s", "134 ms", "129 ms", "410 ms", "96 ms"];

function pad(n) {
  return String(n).padStart(2, "0");
}

function useRuns() {
  const [runs, setRuns] = useState([
    { id: 3, time: "09:41:02", name: "refunds over 5000", ms: "129 ms" },
    { id: 2, time: "09:38:57", name: "weekly export", ms: "2.1 s" },
    { id: 1, time: "09:31:14", name: "invoice reminder", ms: "410 ms" },
  ]);
  useEffect(() => {
    let sec = 9 * 3600 + 41 * 60 + 2;
    let id = 4;
    const t = setInterval(() => {
      sec += 20 + Math.floor(Math.random() * 60);
      const time = `${pad(Math.floor(sec / 3600))}:${pad(Math.floor(sec / 60) % 60)}:${pad(sec % 60)}`;
      const run = { id: id++, time, name: NAMES[id % NAMES.length], ms: MS[id % MS.length] };
      setRuns((r) => [run, ...r].slice(0, 3));
    }, 2600);
    return () => clearInterval(t);
  }, []);
  return runs;
}

function Tool({ d }) {
  return (
    <span className="tool">
      <svg viewBox="0 0 16 16" width="11" height="11" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d={d} />
      </svg>
    </span>
  );
}

function FlowCard() {
  const runs = useRuns();
  const wrap = useRef(null);
  const [mins, setMins] = useState(26);
  useEffect(() => {
    const t = setInterval(() => setMins((m) => m + 1), 60000);
    return () => clearInterval(t);
  }, []);
  useEffect(() => {
    const el = wrap.current;
    if (!el || window.matchMedia("(hover: none)").matches) return;
    let tx = 0, ty = 0, cx = 0, cy = 0, raf = 0;
    const tick = () => {
      cx += (tx - cx) * 0.08;
      cy += (ty - cy) * 0.08;
      el.style.setProperty("--rx", `${3 - cy * 3}deg`);
      el.style.setProperty("--ry", `${-13 + cx * 5}deg`);
      // stop the loop as soon as the tilt has settled (no style work while idle)
      if (Math.abs(tx - cx) > 0.002 || Math.abs(ty - cy) > 0.002) raf = requestAnimationFrame(tick);
      else raf = 0;
    };
    const move = (e) => {
      tx = (e.clientX / window.innerWidth - 0.5) * 2;
      ty = (e.clientY / window.innerHeight - 0.5) * 2;
      if (!raf) raf = requestAnimationFrame(tick);
    };
    window.addEventListener("pointermove", move, { passive: true });
    return () => {
      window.removeEventListener("pointermove", move);
      cancelAnimationFrame(raf);
    };
  }, []);
  return (
    <div className="flow-stage">
      <div className="flow-card" ref={wrap}>
        <div className="flow-head">
          <span className="fc-title">Refunds over 5000</span>
          <span className="fc-sep" />
          <span className="mono fc-meta">3 steps / 1 branch</span>
          <span className="mono fc-running">running</span>
        </div>
        <div className="fc-tools">
          <Tool d="M4 2.5 12 8l-3.6.8L7 12.5z" />
          <Tool d="M8 3v10M3 8h10" />
          <Tool d="M4 12V8a3 3 0 0 1 3-3h5M10 2.5 12.5 5 10 7.5" />
        </div>
        <span className="mono fc-zoom">100%</span>
        <svg className="fc-wires" viewBox="0 0 600 300" preserveAspectRatio="none" aria-hidden="true">
          <path className="wire" d="M134 132 C 170 132, 170 66, 222 66" />
          <path className="wire" d="M134 132 C 170 132, 170 196, 222 196" />
          <path className="wire" d="M392 66 C 430 66, 420 130, 466 130" />
          <path className="wire" d="M392 196 C 430 196, 420 130, 466 130" />
          <path className="wire-flow" d="M134 132 C 170 132, 170 66, 222 66" />
          <path className="wire-flow d2" d="M392 66 C 430 66, 420 130, 466 130" />
        </svg>
        <div className="node n-refund">
          <b>Refund created</b>
          <span className="mono">stripe</span>
          <i className="port r" />
          <i className="port l" />
        </div>
        <span className="mono chip c-true">true</span>
        <span className="mono chip c-else">else</span>
        <div className="node n-amount">
          <b>Amount over 5000</b>
          <span className="mono">condition</span>
          <i className="port l" />
          <i className="port r" />
        </div>
        <div className="node n-log">
          <b>Log to warehouse</b>
          <span className="mono">postgres</span>
          <i className="port l" />
          <i className="port r" />
        </div>
        <div className="node n-ask">
          <b>Ask finance</b>
          <span className="mono">waiting on a yes</span>
          <i className="port l" />
        </div>
        <span className="mono chip c-wait">
          <i className="dot-g" /> {mins} min
        </span>
        <div className="fc-runs">
          <span className="mono fc-label">last runs</span>
          <ul>
            {runs.map((r, i) => (
              <li key={r.id} className={i === 0 ? "new" : ""}>
                <i className={i === 0 ? "dot-l" : "dot-g"} />
                <span className="mono t">{r.time}</span>
                <span className="mono n">{r.name}</span>
                <span className="mono ms">{r.ms}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}

export default function Hero() {
  return (
    <section id="top" className="hero">
      <div className="dotgrid" aria-hidden="true" />
      <div className="wrap hero-in">
        <div className="hero-copy">
          <span className="badge-box mono load l1">
            <i className="sq" /> open beta / 240 apps connected
          </span>
          <h1 className="hero-title">
            <span className="line load l2">The handoffs run</span>
            <span className="line load l3">
              <em>themselves</em>.
            </span>
          </h1>
          <p className="hero-sub load l4">
            Flowline runs the steps between your apps and only pings a person when it matters.
          </p>
          <div className="hero-ctas load l5">
            <a href="#start" className="btn btn-lime" onClick={(e) => (e.preventDefault(), scrollToId("#start"))}>
              Start free
            </a>
            <a href="#product" className="btn btn-ghost" onClick={(e) => (e.preventDefault(), scrollToId("#product"))}>
              <svg width="9" height="10" viewBox="0 0 9 10" aria-hidden="true">
                <path d="M0 0 9 5 0 10z" fill="currentColor" />
              </svg>
              Watch a build, 2 minutes
            </a>
          </div>
          <p className="mono fine load l6">free for 14 days / no card / no call with sales</p>
        </div>
        <div className="load l7 flow-pos">
          <FlowCard />
        </div>
      </div>
    </section>
  );
}

export function Integrations() {
  const apps = [
    ["SL", "slack"], ["ST", "stripe"], ["PG", "postgres"], ["HS", "hubspot"],
    ["NO", "notion"], ["GM", "gmail"], ["WH", "webhooks"], ["+", "233 more"],
  ];
  const [active, setActive] = useState(0);
  const [rowRef, rowOn] = useEnter("top 92%");
  useEffect(() => {
    const t = setInterval(() => setActive((a) => (a + 1) % 7), 900);
    return () => clearInterval(t);
  }, []);
  return (
    <section className="integrations" id="product">
      <div className="wrap">
        <Type className="mono int-label" text="connects to 240 apps, and to whatever you built yourself" speed={22} start="top 92%" />
        <div ref={rowRef} className={`int-row ${rowOn ? "in" : ""}`}>
          {apps.map(([k, n], i) => (
            <div key={n} className={`int-node ${i === active ? "on" : ""}`} style={{ "--i": i }}>
              <span className="int-ico mono">{k}</span>
              <span className="mono int-name">{n}</span>
              {i < apps.length - 1 && (
                <span className="int-link">
                  {i === active && <i className="int-run" />}
                </span>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
