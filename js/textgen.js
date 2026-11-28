// "Text generation" effect: headings and lead paragraphs appear word by word as they scroll into view.
// Progressive enhancement: words are only hidden (CSS, under `html.js`) after this module has split them,
// so without JS, with reduced motion or if anything fails the plain text is simply there.
//
// Accessibility: the animated words live in an aria-hidden wrapper and a visually-hidden copy of the full
// text sits next to them. Elements containing links/buttons are not hidden from assistive tech (their words
// are plain inline-block spans) so focusable content never ends up under aria-hidden.
// Layout: words are inline-block spans that are only faded (opacity/transform/filter), so the block keeps its
// full size from the start and nothing shifts.

export const WORD_MS = 32; // stagger between consecutive words
export const DURATION_MS = 420; // fade of a single word
export const MAX_TOTAL_MS = 1200; // whole block, first word start to last word end
export const MAX_WORDS = 70; // longer bodies keep the plain fade-in of their container
export const WORD_CLASS = "tg-w";
export const GEN_CLASS = "is-gen";
export const INSTANT_CLASS = "tg-instant";
export const TYPING_CLASS = "is-typing";

/** Splits text into alternating whitespace / word tokens (a "word" is a run of non-whitespace, punctuation included). */
export function splitWords(text) {
  return String(text ?? "")
    .split(/(\s+)/)
    .filter((s) => s !== "")
    .map((s) => ({ text: s, word: !/^\s+$/.test(s) }));
}

export const countWords = (text) => splitWords(text).filter((t) => t.word).length;

/** Per-word stagger and total duration for a block of `count` words, capped at `maxTotalMs`. */
export function plan(count, { wordMs = WORD_MS, durationMs = DURATION_MS, maxTotalMs = MAX_TOTAL_MS } = {}) {
  if (!(count > 0)) return { step: 0, duration: durationMs, total: 0 };
  const room = Math.max(0, maxTotalMs - durationMs);
  const step = count > 1 ? Math.min(wordMs, room / (count - 1)) : 0;
  return { step, duration: durationMs, total: Math.round(step * (count - 1) + durationMs) };
}

const FOCUSABLE = "a[href], button, input, select, textarea, [tabindex]";

/**
 * Replaces every word of `el` by a span (inline markup such as <strong>/<a> is kept in place, only its text
 * nodes are split). Returns the number of words, or 0 when the element was left untouched (empty or too long).
 */
export function splitElement(el, { maxWords = MAX_WORDS } = {}) {
  const doc = el.ownerDocument;
  const existing = el.querySelectorAll(`.${WORD_CLASS}`).length;
  if (existing) return existing; // already split and not re-translated since
  const full = (el.textContent ?? "").replace(/\s+/g, " ").trim();
  const count = countWords(full);
  if (count === 0 || count > maxWords) return 0;

  const walker = doc.createTreeWalker(el, 4 /* NodeFilter.SHOW_TEXT */);
  const nodes = [];
  for (let n = walker.nextNode(); n; n = walker.nextNode()) nodes.push(n);

  let index = 0;
  for (const node of nodes) {
    const frag = doc.createDocumentFragment();
    for (const tok of splitWords(node.nodeValue)) {
      if (!tok.word) {
        frag.append(doc.createTextNode(tok.text));
        continue;
      }
      const span = doc.createElement("span");
      span.className = WORD_CLASS;
      span.dataset.i = String(index++);
      span.textContent = tok.text;
      frag.append(span);
    }
    node.replaceWith(frag);
  }

  if (!el.querySelector(FOCUSABLE)) {
    const visual = doc.createElement("span");
    visual.className = "tg-vis";
    visual.setAttribute("aria-hidden", "true");
    visual.append(...Array.from(el.childNodes));
    const sr = doc.createElement("span");
    sr.className = "tg-sr";
    sr.textContent = full;
    el.append(sr, visual);
  }
  return index;
}

/**
 * Wires every [data-textgen] element under `root`.
 * `refresh()` must run after (re)translation: it splits the new text and either shows it instantly (reduced
 * motion, no IntersectionObserver, or a block that was already generated before a language change) or waits
 * for the block to scroll into view and plays it exactly once.
 */
export function initTextGen(root, env = {}) {
  const IO = "IntersectionObserver" in env ? env.IntersectionObserver : globalThis.IntersectionObserver;
  const reduced = env.reducedMotion ?? false;
  const wait = env.setTimeout ?? globalThis.setTimeout.bind(globalThis);
  const done = new WeakSet();
  const totals = new WeakMap();
  const observer =
    typeof IO === "function" && !reduced
      ? new IO(
          (entries) => {
            for (const entry of entries) {
              if (!entry.isIntersecting) continue;
              observer.unobserve(entry.target);
              play(entry.target);
            }
          },
          { threshold: 0.1, rootMargin: "0px 0px -6% 0px" },
        )
      : null;

  function play(el) {
    if (done.has(el)) return;
    done.add(el);
    const total = totals.get(el) ?? 0;
    el.classList.add(GEN_CLASS);
    if (el.hasAttribute("data-textgen-caret")) {
      el.classList.add(TYPING_CLASS);
      wait(() => el.classList.remove(TYPING_CLASS), total);
    }
  }

  function refresh() {
    for (const el of root.querySelectorAll("[data-textgen]")) {
      el.classList.remove(GEN_CLASS, INSTANT_CLASS, TYPING_CLASS);
      const count = splitElement(el);
      if (count === 0) continue;
      const { step, duration, total } = plan(count);
      totals.set(el, total);
      el.style.setProperty("--tg-dur", `${duration}ms`);
      for (const w of el.querySelectorAll(`.${WORD_CLASS}`)) w.style.setProperty("--tg-d", `${Math.round(Number(w.dataset.i) * step)}ms`);
      if (!observer || done.has(el)) {
        // Nothing to wait for: show the (re)translated text at once, without replaying.
        done.add(el);
        el.classList.add(INSTANT_CLASS, GEN_CLASS);
      } else {
        observer.observe(el);
      }
    }
  }

  refresh();
  return { refresh, disconnect: () => observer?.disconnect() };
}
