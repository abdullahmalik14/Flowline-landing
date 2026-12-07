import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Chevrons } from "./Mark.jsx";
import { reducedMotion } from "../anim.jsx";

const WORDS = [
  { t: "The", l: 0 }, { t: "best", l: 0 }, { t: "workflow", l: 0 }, { t: "is", l: 0 }, { t: "the", l: 0 }, { t: "one", l: 0 },
  { t: "nobody", l: 1, em: true }, { t: "mentions", l: 1, em: true }, { t: "in", l: 1 }, { t: "standup.", l: 1 },
];
const LABEL = "[ what we are actually selling ]";

/*
  Pinned lime panel: a small lime tile scrolls in, grows past the edges of the
  screen, writes the line word by word, then folds back into a tile which flies
  down into the hub of the next section.
*/
export default function Panel() {
  const sec = useRef(null);
  const panel = useRef(null);
  const label = useRef(null);
  const fly = useRef(null);

  useEffect(() => {
    const el = panel.current;
    const words = el.querySelectorAll(".pw");
    const reduced = reducedMotion();
    const mobile = window.innerWidth < 760;
    const tile = mobile ? 116 : 140;
    const endTile = mobile ? 140 : 180;
    const ctx = gsap.context(() => {
      gsap.set(el, { width: tile, height: tile, borderRadius: 34, xPercent: -50, yPercent: -50 });
      gsap.set(words, { opacity: 0, filter: "blur(10px)", y: 16 });
      const tl = gsap.timeline({
        defaults: { ease: "none" },
        scrollTrigger: reduced
          ? undefined
          : { trigger: sec.current, start: "top top", end: "bottom bottom", scrub: 0.25, invalidateOnRefresh: true },
      });
      tl.to(el, {
        width: () => window.innerWidth + 24,
        height: () => Math.min(window.innerHeight * 0.62, mobile ? 520 : 600),
        borderRadius: 26,
        duration: 0.26,
        ease: "power2.inOut",
      })
        .to(el.querySelector(".p-copy"), { opacity: 1, duration: 0.02 }, 0.24)
        .to({ n: 0 }, {
          n: LABEL.length,
          duration: 0.14,
          onUpdate() {
            label.current.textContent = LABEL.slice(0, Math.round(this.targets()[0].n));
          },
        }, 0.24)
        .to(words, { opacity: 1, filter: "blur(0px)", y: 0, stagger: 0.035, duration: 0.08 }, 0.27)
        .to(el.querySelector(".p-logo"), { y: () => (window.innerWidth < 760 ? 70 : 52), duration: 0.12 }, 0.2)
        .to({}, { duration: 0.12 })
        .to(el.querySelector(".p-copy"), { opacity: 0, filter: "blur(8px)", duration: 0.08 })
        .to(el.querySelector(".p-logo"), { y: 0, duration: 0.2, ease: "power2.inOut" }, "<")
        .to(el, { width: endTile, height: endTile, borderRadius: 34, duration: 0.2, ease: "power2.inOut" }, "<");
      if (reduced) tl.progress(1);
    }, sec);

    // flight of the folded tile into the hub of the reliability section.
    // The start / end scroll positions are measured once per layout (not every
    // frame), and the loop does nothing while the tile is resting.
    const flyEl = fly.current;
    let s0 = 0;
    let s1 = 1;
    let state = ""; // "idle" | "fly" | "landed"
    const measure = () => {
      const hub = document.querySelector(".hub-slot");
      if (!hub || !sec.current) return;
      const sy = window.scrollY;
      const secR = sec.current.getBoundingClientRect();
      const b = hub.getBoundingClientRect();
      const H = window.innerHeight;
      s0 = sy + (secR.bottom - H);
      s1 = Math.max(s0 + 50, sy + (b.top + b.height / 2) - H * 0.62);
    };
    let n = 0;
    const update = () => {
      if (state !== "fly" && ++n % 45 === 0) measure(); // cheap safety net if the layout shifted
      const hub = document.querySelector(".hub-slot");
      if (!hub || !sec.current) return;
      const sy = window.scrollY;
      const p = gsap.utils.clamp(0, 1, (sy - s0) / (s1 - s0));
      if (p <= 0) {
        if (state === "idle") return;
        state = "idle";
        el.style.visibility = "visible";
        flyEl.style.opacity = 0;
        hub.classList.remove("landed");
        return;
      }
      if (p >= 1) {
        if (state === "landed") return;
        state = "landed";
        el.style.visibility = "hidden";
        flyEl.style.opacity = 0;
        hub.classList.add("landed");
        return;
      }
      state = "fly";
      const e = p < 0.5 ? 2 * p * p : 1 - Math.pow(-2 * p + 2, 2) / 2;
      const a = el.getBoundingClientRect();
      const b = hub.getBoundingClientRect();
      el.style.visibility = "hidden";
      hub.classList.remove("landed");
      const x = a.left + (b.left - a.left) * e;
      const y = a.top + (b.top - a.top) * e;
      const w = a.width + (b.width - a.width) * e;
      flyEl.style.opacity = 1;
      flyEl.style.transform = `translate3d(${x}px, ${y}px, 0)`;
      flyEl.style.width = `${w}px`;
      flyEl.style.height = `${w}px`;
      flyEl.style.setProperty("--p", e);
    };
    measure();
    const onRefresh = () => {
      measure();
      state = "";
    };
    ScrollTrigger.addEventListener("refresh", onRefresh);
    gsap.ticker.add(update);
    return () => {
      gsap.ticker.remove(update);
      ScrollTrigger.removeEventListener("refresh", onRefresh);
      ctx.revert();
    };
  }, []);

  return (
    <section className="panel-sec" ref={sec}>
      <div className="panel-sticky">
        <div className="panel" ref={panel}>
          <div className="p-dots" aria-hidden="true" />
          <div className="p-copy">
            <span className="mono p-label" ref={label} />
            <h2 className="p-title">
              {[0, 1].map((line) => (
                <span className="p-line" key={line}>
                  {WORDS.filter((w) => w.l === line).map((w, i) => (
                    <span key={i} className={`pw ${w.em ? "em" : ""}`}>
                      {w.t}{" "}
                    </span>
                  ))}
                </span>
              ))}
            </h2>
          </div>
          <span className="p-logo">
            <Chevrons />
          </span>
        </div>
      </div>
      <div className="fly-tile" ref={fly} aria-hidden="true">
        <span className="ft-a">
          <span className="p-logo"><Chevrons /></span>
        </span>
        <span className="ft-b">
          <Chevrons />
        </span>
      </div>
    </section>
  );
}
