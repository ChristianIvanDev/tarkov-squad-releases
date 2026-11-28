import { RELEASES_PAGE, formatDate, formatSize, loadReleases } from "./releases.js";
import { initReveal } from "./reveal.js";
import { initTextGen } from "./textgen.js";
import { getLang, initI18n, LANGS, onLanguageChange, setLanguage, t } from "./i18n.js";
import { activeStep, sectionProgress } from "./progress.js";

const $ = (sel, root = document) => root.querySelector(sel);

function el(tag, props = {}, ...children) {
  const node = document.createElement(tag);
  for (const [k, v] of Object.entries(props)) {
    if (k === "class") node.className = v;
    else if (v !== null && v !== undefined) node.setAttribute(k, v);
  }
  for (const c of children) node.append(c);
  return node;
}

const tr = (key, params) => t(getLang(), key, params);

function downloadButton(release) {
  return el("a", { class: "btn btn-primary", href: release.url, rel: "noopener" },
    el("span", {}, tr("latest.download", { version: release.version })),
    el("span", { class: "arrow", "aria-hidden": "true" }, "↓"));
}

function renderLatest(state, releases) {
  const box = $("#latest");
  box.replaceChildren();
  box.setAttribute("aria-busy", "false");
  const fallback = el("a", { class: "fallback", href: RELEASES_PAGE, rel: "noopener" }, tr("latest.allDownloads"));
  const latest = releases[0];
  const lang = getLang();

  if (state === "ready" && latest) {
    const meta = [formatDate(latest.date, lang), formatSize(latest.sizeBytes, lang)].filter(Boolean).join(" · ");
    box.append(el("p", { class: "latest-version" }, tr("latest.label"), el("strong", {}, `v${latest.version}`)));
    if (meta) box.append(el("p", { class: "latest-meta" }, meta));
    if (latest.url) box.append(downloadButton(latest), el("br"));
    else box.append(el("p", { class: "muted" }, tr("latest.noInstaller")));
    box.append(fallback);
    return;
  }
  const kind = ["empty", "ratelimit"].includes(state) ? state : "error";
  box.append(el("p", {}, el("strong", {}, tr(`latest.${kind}.title`))), el("p", { class: "muted" }, tr(`latest.${kind}.hint`)), fallback);
}

function renderVersions(state, releases) {
  const box = $("#versions-list");
  box.replaceChildren();
  if (state !== "ready") {
    const kind = ["empty", "ratelimit"].includes(state) ? state : "error";
    box.append(el("p", { class: kind === "empty" ? "state" : "state err" }, tr(`versions.${kind}`), " ", el("a", { href: RELEASES_PAGE, rel: "noopener" }, tr("versions.viewOnGithub"))));
    return;
  }
  releases.forEach((r, i) => {
    const head = el("div", { class: "version-head" }, el("h3", {}, `v${r.version}${i === 0 ? ` ${tr("versions.latestTag")}` : ""}`), el("span", { class: "version-date" }, formatDate(r.date, getLang())));
    const card = el("article", { class: "version" }, head);
    // Release notes come from GitHub and are shown exactly as written.
    card.append(el("p", { class: "version-notes" }, r.notes || tr("versions.noNotes")));
    if (r.url) card.append(el("a", { class: "btn btn-small", href: r.url, rel: "noopener" }, tr("versions.download", { version: r.version })));
    else card.append(el("a", { class: "btn btn-small", href: r.pageUrl, rel: "noopener" }, tr("versions.viewOnGithub")));
    box.append(card);
  });
}

function initTutorialProgress() {
  const wrap = $("[data-steps]");
  const fill = $("[data-rail-fill]");
  const counter = $("[data-step-counter]");
  const steps = Array.from(document.querySelectorAll("[data-step]"));
  if (!wrap || !fill || !steps.length) return;
  const update = () => {
    const vh = window.innerHeight;
    fill.style.transform = `scaleY(${sectionProgress(wrap.getBoundingClientRect(), vh)})`;
    const idx = activeStep(steps.map((s) => s.getBoundingClientRect().top), vh);
    steps.forEach((s, i) => s.classList.toggle("is-active", i === idx));
    if (counter) counter.textContent = tr("tutorial.counter", { n: Math.max(idx + 1, 0) });
  };
  // Cheap enough (a handful of rects) to run on every scroll; writes only transform and a class.
  addEventListener("scroll", update, { passive: true });
  addEventListener("resize", update);
  update();
  return update;
}

function initNavHighlight() {
  const links = Array.from(document.querySelectorAll("[data-nav]"));
  if (!("IntersectionObserver" in window)) return;
  const sections = links.map((a) => $(a.getAttribute("href")));
  const io = new IntersectionObserver((entries) => {
    for (const e of entries) {
      if (!e.isIntersecting) continue;
      links.forEach((a) => {
        if (a.getAttribute("href") === `#${e.target.id}`) a.setAttribute("aria-current", "true");
        else a.removeAttribute("aria-current");
      });
    }
  }, { rootMargin: "-35% 0px -60% 0px" });
  sections.forEach((s) => s && io.observe(s));
}

const reduced = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches ?? false;
const storage = (() => { try { return window.localStorage; } catch { return null; } })();

// Translate first, so reveal and text generation see the final text.
initI18n({ languages: navigator.languages?.length ? navigator.languages : [navigator.language], storage });
initReveal(document, { reducedMotion: reduced });
const textgen = initTextGen(document, { reducedMotion: reduced });
window.__revealReady = true;
const updateProgress = initTutorialProgress();
initNavHighlight();

let loaded = null;
const renderReleases = () => {
  if (!loaded) return;
  renderLatest(loaded.state, loaded.releases);
  renderVersions(loaded.state, loaded.releases);
};

// Keeps whatever the reader is looking at in place when the text (and so the heights) change.
function captureAnchor() {
  const topbar = $(".topbar")?.getBoundingClientRect().bottom ?? 0;
  for (const node of document.querySelectorAll("main h1, main h2, main h3, main [data-reveal], .footer")) {
    const r = node.getBoundingClientRect();
    if (r.bottom <= topbar + 4) continue;
    return () => {
      const delta = node.getBoundingClientRect().top - r.top;
      if (delta) window.scrollTo({ top: window.scrollY + delta, behavior: "instant" });
    };
  }
  return () => {};
}

onLanguageChange(() => {
  renderReleases();
  updateProgress?.();
  textgen.refresh();
});

for (const btn of document.querySelectorAll("[data-lang]")) {
  btn.addEventListener("click", () => {
    const lang = btn.getAttribute("data-lang");
    if (!LANGS.includes(lang) || lang === getLang()) return;
    const restore = captureAnchor();
    setLanguage(lang, { storage });
    restore();
  });
}

loadReleases().then((result) => {
  loaded = result;
  renderReleases();
});
