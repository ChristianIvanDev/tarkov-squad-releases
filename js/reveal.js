// Scroll-reveal: elements with [data-reveal] fade in once as they enter the viewport.
// Progressive enhancement: the hidden state exists in CSS only under `html.js`; this module is what
// reveals things, so when IntersectionObserver is missing (or the user prefers reduced motion) every
// element is revealed immediately.

export const REVEALED_CLASS = "is-revealed";
export const STAGGER_MS = 70;

/** Gives each [data-reveal] child of a [data-reveal-stagger] parent an increasing transition delay. */
export function applyStagger(root, stepMs = STAGGER_MS) {
  for (const parent of root.querySelectorAll("[data-reveal-stagger]")) {
    let i = 0;
    for (const child of parent.querySelectorAll(":scope > [data-reveal]")) {
      child.style.setProperty("--reveal-delay", `${Math.min(i, 8) * stepMs}ms`);
      i += 1;
    }
  }
}

/**
 * @param {ParentNode} root
 * @param {{ IntersectionObserver?: typeof IntersectionObserver, reducedMotion?: boolean }} [env]
 * @returns {{ revealAll: () => void, disconnect: () => void }}
 */
export function initReveal(root, env = {}) {
  const IO = "IntersectionObserver" in env ? env.IntersectionObserver : globalThis.IntersectionObserver;
  const reduced = env.reducedMotion ?? false;
  const items = Array.from(root.querySelectorAll("[data-reveal]"));
  const show = (el) => el.classList.add(REVEALED_CLASS);
  const revealAll = () => items.forEach(show);

  applyStagger(root);

  if (typeof IO !== "function" || reduced) {
    revealAll();
    return { revealAll, disconnect() {} };
  }

  const observer = new IO(
    (entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        show(entry.target);
        observer.unobserve(entry.target); // each element is revealed once
      }
    },
    { threshold: 0.12, rootMargin: "0px 0px -6% 0px" },
  );
  for (const el of items) observer.observe(el);
  return { revealAll, disconnect: () => observer.disconnect() };
}
