import { useEffect, useRef } from "react";
import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { startFiber } from "./fiber.js";
import { setLenis } from "./scroll.js";
import Nav from "./components/Nav.jsx";
import Hero, { Integrations } from "./components/Hero.jsx";
import Features from "./components/Features.jsx";
import Panel from "./components/Panel.jsx";
import Reliability from "./components/Reliability.jsx";
import Tuesday from "./components/Tuesday.jsx";
import Numbers from "./components/Numbers.jsx";
import Pricing from "./components/Pricing.jsx";
import { FinalCta, Footer } from "./components/Close.jsx";

gsap.registerPlugin(ScrollTrigger);

export default function App() {
  const canvas = useRef(null);

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const lenis = new Lenis({ lerp: reduced ? 1 : 0.085, smoothWheel: !reduced, wheelMultiplier: 0.9 });
    setLenis(lenis);
    window.__lenis = lenis;
    lenis.on("scroll", ScrollTrigger.update);
    const tick = (t) => lenis.raf(t * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    const stop = startFiber(canvas.current, { getScroll: () => window.scrollY });
    const onRefresh = () => window.dispatchEvent(new Event("fiber-rebuild"));
    ScrollTrigger.addEventListener("refresh", onRefresh);
    const t = setTimeout(() => ScrollTrigger.refresh(), 400);
    document.fonts && document.fonts.ready.then(() => ScrollTrigger.refresh());

    return () => {
      clearTimeout(t);
      ScrollTrigger.removeEventListener("refresh", onRefresh);
      stop();
      gsap.ticker.remove(tick);
      lenis.destroy();
      setLenis(null);
    };
  }, []);

  return (
    <>
      <canvas ref={canvas} className="fiber" aria-hidden="true" />
      <div className="grain" aria-hidden="true" />
      <Nav />
      <main>
        <Hero />
        <Integrations />
        <div id="frost" className="frost">
          <Features />
          <Panel />
          <Reliability />
          <Tuesday />
          <Numbers />
        </div>
        <Pricing />
        <FinalCta />
      </main>
      <Footer />
    </>
  );
}
