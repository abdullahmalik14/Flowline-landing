let lenis = null;
export function setLenis(instance) {
  lenis = instance;
}
export function getLenis() {
  return lenis;
}
export function getScroll() {
  return lenis ? lenis.animatedScroll : window.scrollY;
}
export function scrollToId(id) {
  const el = document.querySelector(id);
  if (!el) return;
  if (lenis) lenis.scrollTo(el, { offset: -80, duration: 1.4 });
  else el.scrollIntoView({ behavior: "smooth", block: "start" });
}
