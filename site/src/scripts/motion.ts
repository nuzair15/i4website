// Site motion: floating header, smooth wheel scrolling, parallax, letter fill, sideways text,
// reveals, counters and the page wipe. Everything here is skipped when the visitor prefers
// reduced motion: html.motion is then never set, and content simply shows.
import Lenis from "lenis";

const root = document.documentElement;
const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
const head = document.querySelector<HTMLElement>(".site-head");

/* Header: white once the page scrolls past its dark top, hidden while scrolling down, back on scroll up. */
let lastY = scrollY;
function updateHeader(y: number) {
  if (!head) return;
  head.classList.toggle("is-solid", y > 40);
  if (y > 300 && y > lastY + 2) head.classList.add("is-hidden");
  else if (y < lastY - 2 || y <= 300) head.classList.remove("is-hidden");
  lastY = y;
}

/* Elements that move with the scroll, measured only while on screen. */
const onScreen = new Set<Element>();
const watch = new IntersectionObserver((es) => es.forEach((e) => (e.isIntersecting ? onScreen.add(e.target) : onScreen.delete(e.target))), { rootMargin: "20% 0px" });
const parallax = [...document.querySelectorAll<HTMLElement>("[data-parallax]")];
const fills = [...document.querySelectorAll<HTMLElement>("[data-fill]")];
const drifts = [...document.querySelectorAll<HTMLElement>("[data-drift]")];
const heroCopy = document.querySelector<HTMLElement>("[data-hero-parallax]");
if (!calm) [...parallax, ...fills, ...drifts].forEach((el) => watch.observe(el));

function frame() {
  const vh = innerHeight;
  if (heroCopy) {
    const p = Math.min(Math.max(scrollY / (vh * 0.65), 0), 1);
    heroCopy.style.transform = `translate3d(0,${p * 18}vh,0)`;
    heroCopy.style.opacity = String(1 - p * 0.75);
  }
  for (const el of parallax) {
    if (!onScreen.has(el)) continue;
    const r = el.getBoundingClientRect();
    const speed = parseFloat(el.dataset.parallax || "0.1");
    el.style.transform = `translate3d(0,${((r.top + r.height / 2 - vh / 2) * -speed).toFixed(1)}px,0)`;
  }
  for (const el of fills) {
    if (!onScreen.has(el)) continue;
    const r = el.getBoundingClientRect();
    const start = vh * 0.85, end = vh * 0.4 - r.height;
    el.style.setProperty("--p", Math.min(Math.max((start - r.top) / (start - end), 0), 1).toFixed(3));
  }
  for (const el of drifts) {
    if (!onScreen.has(el)) continue;
    const r = el.getBoundingClientRect();
    const p = (vh - r.top) / (vh + r.height); // 0 entering at the bottom, 1 leaving at the top
    el.querySelectorAll<HTMLElement>("span").forEach((s, k) => s.style.setProperty("--x", `${((k % 2 ? 1 : -1) * (p - 0.5) * 30).toFixed(2)}vw`));
  }
}

let queued = false;
const tick = () => { queued = false; updateHeader(scrollY); if (!calm) frame(); };
const onScroll = () => { if (!queued) { queued = true; requestAnimationFrame(tick); } };

if (!calm && matchMedia("(hover: hover) and (pointer: fine)").matches) {
  // Smooth wheel scrolling on mouse devices only; touch keeps the device's own scrolling.
  const lenis = new Lenis({ duration: 1.1, smoothWheel: true, anchors: { offset: -(head?.offsetHeight ?? 88) - 16 } });
  lenis.on("scroll", onScroll);
  const raf = (t: number) => { lenis.raf(t); requestAnimationFrame(raf); };
  requestAnimationFrame(raf);
  // Hold smooth scrolling still while the full-screen menu is open.
  if (head) new MutationObserver(() => (head.classList.contains("is-open") ? lenis.stop() : lenis.start())).observe(head, { attributes: true, attributeFilter: ["class"] });
} else {
  addEventListener("scroll", onScroll, { passive: true });
}
addEventListener("resize", onScroll, { passive: true });
tick();

/* Reveals and counters play when they come into view. */
if (!calm) {
  const seen = new IntersectionObserver((es) => es.forEach((e) => {
    if (!e.isIntersecting) return;
    e.target.classList.add("is-in");
    seen.unobserve(e.target);
    const el = e.target as HTMLElement;
    if (el.dataset.count) count(el);
  }), { rootMargin: "0px 0px -12% 0px" });
  document.querySelectorAll("[data-reveal],[data-count]").forEach((el) => seen.observe(el));
}
function count(el: HTMLElement) {
  const target = parseFloat(el.dataset.count!), suffix = el.dataset.suffix ?? "", t0 = performance.now();
  const step = (t: number) => {
    const k = Math.min((t - t0) / 1600, 1), e = 1 - Math.pow(1 - k, 3);
    el.textContent = Math.round(target * e).toString() + suffix;
    if (k < 1) requestAnimationFrame(step);
  };
  requestAnimationFrame(step);
}

/* Page wipe: internal links drop two panels and the logo down over the page before leaving;
   the next page lets them carry on down and off. */
if (!calm) {
  let leaving = false;
  document.addEventListener("click", (e) => {
    if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    const a = (e.target as Element).closest?.("a[href]") as HTMLAnchorElement | null;
    if (!a || (a.target && a.target !== "_self") || a.hasAttribute("download")) return;
    const href = a.getAttribute("href") || "";
    if (!href || href.startsWith("#") || /^(mailto:|tel:|javascript:)/i.test(href)) return;
    if (a.origin !== location.origin || (a.pathname === location.pathname && a.hash)) return;
    e.preventDefault();
    if (leaving) return;
    leaving = true;
    try { sessionStorage.setItem("i4-wipe", "1"); } catch {}
    root.classList.add("is-leaving");
    setTimeout(() => { location.href = a.href; }, 720);
  });
  // A page restored from the back/forward cache must not stay covered.
  addEventListener("pageshow", (e) => { if (e.persisted) { leaving = false; root.classList.remove("is-leaving", "is-entering"); } });
  setTimeout(() => root.classList.remove("is-entering"), 1800);
}
