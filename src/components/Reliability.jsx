import { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Mark } from "./Mark.jsx";

gsap.registerPlugin(ScrollTrigger);

const REGIONS = [
  { id: "eu-central-1", place: "Frankfurt", pct: 46 },
  { id: "us-east-1", place: "Virginia", pct: 38 },
  { id: "ap-southeast-2", place: "Sydney", pct: 16 },
];

export default function Reliability() {
  const root = useRef(null);
  const wipe = useRef(null);
  const word = useRef(null);
  const content = useRef(null);

  useLayoutEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const section = root.current;
    const wipeEl = wipe.current;
    const wordEl = word.current;
    const contentEl = content.current;

    if (reduced) {
      gsap.set(wipeEl, { autoAlpha: 0 });
      gsap.set(contentEl, { autoAlpha: 1, y: 0 });
      return undefined;
    }

    const mm = gsap.matchMedia();
    mm.add("(min-width: 900px)", () => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: "top top",
          end: "+=230%",
          pin: true,
          scrub: 0.7,
          anticipatePin: 1,
          invalidateOnRefresh: true,
        },
      });
      tl.set(contentEl, { autoAlpha: 0, y: 36 });
      tl.fromTo(wipeEl, { scale: 0.11, y: 80 }, { scale: 2.15, y: 0, ease: "none", duration: 1 });
      tl.fromTo(wordEl, { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.12, ease: "none" }, 0.72);
      tl.to(wordEl, { autoAlpha: 0, duration: 0.1, ease: "none" }, 0.98);
      tl.to(wipeEl, { scale: 0.055, y: -240, autoAlpha: 0, ease: "none", duration: 0.55 }, 1.05);
      tl.to(contentEl, { autoAlpha: 1, y: 0, ease: "none", duration: 0.4 }, 1.42);
      return () => tl.kill();
    });

    mm.add("(max-width: 899px)", () => {
      gsap.set(contentEl, { autoAlpha: 1, y: 0 });
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: "top 75%",
          end: "top 15%",
          scrub: 0.6,
        },
      });
      tl.fromTo(wipeEl, { scale: 0.18, autoAlpha: 1 }, { scale: 6, autoAlpha: 0, ease: "none" });
      tl.fromTo(wordEl, { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.2, ease: "none" }, 0.15);
      tl.to(wordEl, { autoAlpha: 0, duration: 0.2, ease: "none" }, 0.45);
      return () => tl.kill();
    });

    return () => mm.revert();
  }, []);

  return (
    <section className="reliability" ref={root} id="reliability">
      <div className="reliability-stage">
        <div className="wipe" ref={wipe} aria-hidden="true">
          <div className="wipe-inner" ref={word}>
            <Mark size={72} className="mark-dark" />
            <strong>Reliability</strong>
          </div>
        </div>

        <div className="reliability-content" ref={content}>
          <div className="split head-split">
            <div>
              <p className="badge">
                <i />
                reliability
              </p>
              <h2>
                <em>Boring</em> in the ways that matter.
              </h2>
            </div>
            <p className="aside">
              Credentials, retries, rate limits, residency. The parts nobody shows off, and the parts
              that decide the year.
            </p>
          </div>

          <div className="bento">
            <article className="glass bento-card">
              <h3>One runtime, every app</h3>
              <p>
                Flowline holds the credentials, retries and rate limits, so a step behaves the
                same on Stripe or on the API you wrote last week.
              </p>
              <div className="runtime" aria-hidden="true">
                <span>SL</span>
                <span>ST</span>
                <span className="go">
                  <Mark size={46} />
                </span>
                <span>PG</span>
                <span>HS</span>
              </div>
              <small>credentials, retries, rate limits, replay</small>
            </article>

            <article className="glass bento-card">
              <h3>Runs where your data lives</h3>
              <p>
                Pick Frankfurt, Virginia or Sydney. Payloads and logs stay in the region you chose,
                and the audit trail says so in writing.
              </p>
              <ul className="regions">
                {REGIONS.map((region) => (
                  <li key={region.id}>
                    <div>
                      <strong>{region.id}</strong>
                      <span>{region.place}</span>
                    </div>
                    <div className="region-track">
                      <i style={{ "--w": `${region.pct}%` }} />
                    </div>
                    <em>{region.pct}%</em>
                  </li>
                ))}
              </ul>
              <small>
                <i className="dot" /> a payload never leaves the zone
              </small>
            </article>
          </div>
        </div>
      </div>
    </section>
  );
}
