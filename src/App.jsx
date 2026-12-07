import { useEffect, useRef } from "react";
import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { startFiber } from "./fiber.js";
import { setLenis } from "./scroll.js";
import Cursor from "./components/Cursor.jsx";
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
    // phones: url bar show/hide must not trigger full re-measures
    ScrollTrigger.config({ ignoreMobileResize: true });
    const lenis = new Lenis({ lerp: reduced ? 1 : 0.1, smoothWheel: !reduced, wheelMultiplier: 0.95 });
    setLenis(lenis);
    window.__lenis = lenis;
    lenis.on("scroll", ScrollTrigger.update);

    const fiber = startFiber(canvas.current, { getScroll: () => lenis.animatedScroll });
    // ONE animation loop for everything: lenis -> gsap/scrolltrigger -> fibers
    const tick = (t, dtMs) => {
      lenis.raf(t * 1000);
      fiber.render(performance.now());
    };
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    const onRefresh = () => window.dispatchEvent(new Event("fiber-rebuild"));
    ScrollTrigger.addEventListener("refresh", onRefresh);
    const t = setTimeout(() => ScrollTrigger.refresh(), 400);
    document.fonts && document.fonts.ready.then(() => ScrollTrigger.refresh());

    // sections that are off screen pause their looping css animations
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.target.toggleAttribute("data-off", !e.isIntersecting)),
      { rootMargin: "120px 0px" }
    );
    document.querySelectorAll("main section, .footer").forEach((el) => io.observe(el));

    return () => {
      clearTimeout(t);
      io.disconnect();
      ScrollTrigger.removeEventListener("refresh", onRefresh);
      fiber.stop();
      gsap.ticker.remove(tick);
      lenis.destroy();
      setLenis(null);
    };
  }, []);

  return (
    <>
      <canvas ref={canvas} className="fiber" aria-hidden="true" />
      <div className="grain" aria-hidden="true" />
      <Cursor />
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
