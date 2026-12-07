import { useEffect, useState } from "react";
import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import FiberField from "./components/FiberField.jsx";
import Nav from "./components/Nav.jsx";
import Hero from "./components/Hero.jsx";
import { Approvals, CanvasSection, Glue, Integrations, Record } from "./components/Middle.jsx";
import Reliability from "./components/Reliability.jsx";
import Tuesday from "./components/Tuesday.jsx";
import Numbers from "./components/Numbers.jsx";
import Pricing from "./components/Pricing.jsx";
import { FinalCta, Footer } from "./components/Close.jsx";
import { BuildModal, StartModal } from "./components/Modals.jsx";
import { setLenis } from "./scroll.js";

gsap.registerPlugin(ScrollTrigger);

export default function App() {
  const [startOpen, setStartOpen] = useState(false);
  const [plan, setPlan] = useState("");
  const [buildOpen, setBuildOpen] = useState(false);

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const lenis = new Lenis({
      lerp: reduced ? 1 : 0.075,
      smoothWheel: !reduced,
      wheelMultiplier: 0.9,
      touchMultiplier: 1.1,
    });
    setLenis(lenis);
    lenis.on("scroll", ScrollTrigger.update);
    const tick = (time) => {
      lenis.raf(time * 1000);
    };
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    const owned = [];
    document.querySelectorAll(".reveal").forEach((node) => {
      if (reduced) {
        node.classList.add("in");
        return;
      }
      owned.push(
        ScrollTrigger.create({
          trigger: node,
          start: "top 88%",
          once: true,
          onEnter: () => node.classList.add("in"),
        })
      );
    });

    return () => {
      owned.forEach((trigger) => trigger.kill());
      gsap.ticker.remove(tick);
      lenis.destroy();
      setLenis(null);
    };
  }, []);

  useEffect(() => {
    const lenis = document.body;
    if (startOpen || buildOpen) lenis.classList.add("modal-open");
    else lenis.classList.remove("modal-open");
  }, [startOpen, buildOpen]);

  const openStart = (nextPlan = "") => {
    setPlan(nextPlan);
    setStartOpen(true);
  };

  return (
    <>
      <FiberField />
      <div className="vignette" aria-hidden="true" />
      <div className="grain" aria-hidden="true" />
      <Nav onStart={() => openStart()} />
      <main>
        <Hero onStart={() => openStart()} onWatch={() => setBuildOpen(true)} />
        <Integrations />
        <Glue />
        <CanvasSection />
        <Approvals />
        <Record />
        <Reliability />
        <Tuesday />
        <Numbers />
        <Pricing onStart={openStart} onTalk={openStart} />
        <FinalCta />
      </main>
      <Footer />
      <StartModal open={startOpen} plan={plan} onClose={() => setStartOpen(false)} />
      <BuildModal open={buildOpen} onClose={() => setBuildOpen(false)} />
    </>
  );
}
