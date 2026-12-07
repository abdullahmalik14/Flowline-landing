import { useEffect, useRef, useState } from "react";
import { ScrollTrigger } from "gsap/ScrollTrigger";

export const reducedMotion = () =>
  typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

// fires once when the element scrolls into view
export function useEnter(start = "top 85%") {
  const ref = useRef(null);
  const [on, setOn] = useState(false);
  useEffect(() => {
    if (!ref.current) return;
    if (reducedMotion()) {
      setOn(true);
      return;
    }
    const st = ScrollTrigger.create({ trigger: ref.current, start, once: true, onEnter: () => setOn(true) });
    return () => st.kill();
  }, [start]);
  return [ref, on];
}

// heading whose words come in one by one: fade, de-blur, rise
export function Words({ as: Tag = "span", children, className = "", delay = 0, step = 0.06, start }) {
  const [ref, on] = useEnter(start);
  const parts = [];
  let i = 0;
  const walk = (node, keyBase) => {
    if (typeof node === "string") {
      node.split(/(\s+)/).forEach((w, k) => {
        if (!w) return;
        if (/^\s+$/.test(w)) parts.push(" ");
        else {
          const d = delay + i++ * step;
          parts.push(
            <span className="w" key={`${keyBase}-${k}`} style={{ transitionDelay: `${d}s` }}>
              {w}
            </span>
          );
        }
      });
    } else if (node && node.props) {
      const d = delay + i++ * step;
      parts.push(
        <span className="w" key={`${keyBase}-el`} style={{ transitionDelay: `${d}s` }}>
          {node}
        </span>
      );
    }
  };
  (Array.isArray(children) ? children : [children]).forEach((c, idx) => walk(c, idx));
  return (
    <Tag ref={ref} className={`words ${on ? "in" : ""} ${className}`}>
      {parts}
    </Tag>
  );
}

// block that fades / de-blurs / rises in
export function Fade({ as: Tag = "div", className = "", delay = 0, children, start, ...rest }) {
  const [ref, on] = useEnter(start);
  return (
    <Tag ref={ref} className={`fade ${on ? "in" : ""} ${className}`} style={{ transitionDelay: `${delay}s` }} {...rest}>
      {children}
    </Tag>
  );
}

// typewriter for the little mono captions
export function Type({ text, className = "", speed = 26, delay = 0, as: Tag = "span", start }) {
  const [ref, on] = useEnter(start);
  const [n, setN] = useState(0);
  useEffect(() => {
    if (!on) return;
    if (reducedMotion()) return setN(text.length);
    let id;
    const t0 = setTimeout(() => {
      id = setInterval(() => setN((v) => (v >= text.length ? (clearInterval(id), v) : v + 1)), speed);
    }, delay * 1000);
    return () => {
      clearTimeout(t0);
      clearInterval(id);
    };
  }, [on, text, speed, delay]);
  return (
    <Tag ref={ref} className={`type ${className}`} aria-label={text}>
      <span aria-hidden="true">{text.slice(0, n)}</span>
      <span className="type-ghost" aria-hidden="true">{text.slice(n)}</span>
    </Tag>
  );
}

// "01" style labels that scramble before settling
const GLYPHS = ";:/\\|_-=+*<>01#";
export function Scramble({ text, className = "" }) {
  const [ref, on] = useEnter();
  const [out, setOut] = useState(text.replace(/./g, " "));
  useEffect(() => {
    if (!on) return;
    if (reducedMotion()) return setOut(text);
    let f = 0;
    const id = setInterval(() => {
      f++;
      setOut(
        text
          .split("")
          .map((ch, i) => (f > 6 + i * 4 ? ch : GLYPHS[Math.floor(Math.random() * GLYPHS.length)]))
          .join("")
      );
      if (f > 8 + text.length * 4) clearInterval(id);
    }, 45);
    return () => clearInterval(id);
  }, [on, text]);
  return (
    <span ref={ref} className={`scramble ${className}`} aria-label={text}>
      {out}
    </span>
  );
}

// number that counts up when visible
export function Count({ to, duration = 1.8, decimals = 0, suffix = "", prefix = "", delay = 0, className = "" }) {
  const [ref, on] = useEnter();
  const [v, setV] = useState(0);
  useEffect(() => {
    if (!on) return;
    if (reducedMotion()) return setV(to);
    let raf;
    const t0 = performance.now() + delay * 1000;
    const tick = (now) => {
      const p = Math.min(1, Math.max(0, (now - t0) / (duration * 1000)));
      const e = 1 - Math.pow(1 - p, 3);
      setV(to * e);
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [on, to, duration, delay]);
  const txt = v.toLocaleString("en-US", { minimumFractionDigits: decimals, maximumFractionDigits: decimals });
  return (
    <span ref={ref} className={className}>
      {prefix}
      {txt}
      {suffix}
    </span>
  );
}
