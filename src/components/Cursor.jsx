import { useEffect, useRef } from "react";

// Round cursor: a small dot that sticks to the pointer and a soft ring that trails
// behind it and grows over anything clickable. Desktop / mouse only.
const HOVER = "a, button, [role='button'], input, label, summary, .btn, .plan, .slider, .int-node, .tab";
const DARK = ".cta-card, .panel, .fly-tile, .btn-lime, .sl-btn.ok, .pick-chip, .mark";

export default function Cursor() {
  const dot = useRef(null);
  const ring = useRef(null);

  useEffect(() => {
    const mq = window.matchMedia("(hover: hover) and (pointer: fine)");
    if (!mq.matches) return;
    const root = document.documentElement;
    const d = dot.current;
    const r = ring.current;
    let tx = -100, ty = -100; // pointer
    let rx = -100, ry = -100; // ring (lagging)
    let raf = 0;
    let shown = false;

    const loop = () => {
      rx += (tx - rx) * 0.2;
      ry += (ty - ry) * 0.2;
      d.style.transform = `translate3d(${tx}px, ${ty}px, 0)`;
      r.style.transform = `translate3d(${rx}px, ${ry}px, 0)`;
      if (Math.abs(tx - rx) > 0.1 || Math.abs(ty - ry) > 0.1) raf = requestAnimationFrame(loop);
      else raf = 0; // settled: no more work until the mouse moves again
    };
    const wake = () => {
      if (!raf) raf = requestAnimationFrame(loop);
    };
    const show = (on) => {
      if (shown === on) return;
      shown = on;
      root.classList.toggle("cur-on", on);
    };
    const move = (e) => {
      if (e.pointerType && e.pointerType !== "mouse") return;
      if (!shown) {
        rx = tx = e.clientX;
        ry = ty = e.clientY;
        show(true);
      }
      tx = e.clientX;
      ty = e.clientY;
      wake();
    };
    const over = (e) => {
      const t = e.target;
      if (!(t instanceof Element)) return;
      root.classList.toggle("cur-hover", !!t.closest(HOVER));
      root.classList.toggle("cur-dark", !!t.closest(DARK));
    };
    const down = () => root.classList.add("cur-down");
    const up = () => root.classList.remove("cur-down");
    const leave = () => show(false);
    const enter = () => shown || (tx > 0 && show(true));

    window.addEventListener("pointermove", move, { passive: true });
    window.addEventListener("pointerover", over, { passive: true });
    window.addEventListener("pointerdown", down, { passive: true });
    window.addEventListener("pointerup", up, { passive: true });
    document.documentElement.addEventListener("mouseleave", leave);
    document.documentElement.addEventListener("mouseenter", enter);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerover", over);
      window.removeEventListener("pointerdown", down);
      window.removeEventListener("pointerup", up);
      document.documentElement.removeEventListener("mouseleave", leave);
      document.documentElement.removeEventListener("mouseenter", enter);
      root.classList.remove("cur-on", "cur-hover", "cur-dark", "cur-down");
    };
  }, []);

  return (
    <>
      <div className="cursor-ring" ref={ring} aria-hidden="true"><i /></div>
      <div className="cursor-dot" ref={dot} aria-hidden="true"><i /></div>
    </>
  );
}
