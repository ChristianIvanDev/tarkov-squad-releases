import { RELEASES_PAGE, formatDate, formatSize, loadReleases } from "./releases.js";
import { initReveal } from "./reveal.js";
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

function downloadButton(release) {
  const a = el("a", { class: "btn btn-primary", href: release.url, rel: "noopener" },
    el("span", {}, `Descargar v${release.version} para Windows`),
    el("span", { class: "arrow", "aria-hidden": "true" }, "↓"));
  return a;
}

function renderLatest(state, releases) {
  const box = $("#latest");
  box.replaceChildren();
  box.setAttribute("aria-busy", "false");
  const fallback = el("a", { class: "fallback", href: RELEASES_PAGE, rel: "noopener" }, "Ver todas las descargas en GitHub");
  const latest = releases[0];

  if (state === "ready" && latest) {
    const meta = [formatDate(latest.date), formatSize(latest.sizeBytes)].filter(Boolean).join(" · ");
    box.append(el("p", { class: "latest-version" }, "Última versión", el("strong", {}, `v${latest.version}`)));
    if (meta) box.append(el("p", { class: "latest-meta" }, meta));
    if (latest.url) box.append(downloadButton(latest), el("br"));
    else box.append(el("p", { class: "muted" }, "Esta versión no tiene instalador adjunto todavía."));
    box.append(fallback);
    return;
  }
  const messages = {
    empty: ["Aún no hay ninguna versión publicada.", "Vuelve pronto: en cuanto se publique la primera aparecerá aquí."],
    ratelimit: ["GitHub limita las consultas desde tu conexión.", "Espera unos minutos y recarga, o descarga directamente desde GitHub."],
    error: ["No se pudo consultar la última versión.", "Comprueba tu conexión y recarga, o descarga directamente desde GitHub."],
  };
  const [title, hint] = messages[state] ?? messages.error;
  box.append(el("p", {}, el("strong", {}, title)), el("p", { class: "muted" }, hint), fallback);
}

function renderVersions(state, releases) {
  const box = $("#versions-list");
  box.replaceChildren();
  if (state !== "ready") {
    const text = { empty: "Todavía no hay versiones publicadas.", ratelimit: "No se puede cargar el historial ahora mismo (límite de GitHub).", error: "No se pudo cargar el historial." }[state] ?? "No se pudo cargar el historial.";
    box.append(el("p", { class: state === "empty" ? "state" : "state err" }, text, " ", el("a", { href: RELEASES_PAGE, rel: "noopener" }, "Ver en GitHub")));
    return;
  }
  releases.forEach((r, i) => {
    const head = el("div", { class: "version-head" }, el("h3", {}, `v${r.version}${i === 0 ? " (última)" : ""}`), el("span", { class: "version-date" }, formatDate(r.date)));
    const card = el("article", { class: "version" }, head);
    card.append(el("p", { class: "version-notes" }, r.notes || "Sin notas."));
    if (r.url) card.append(el("a", { class: "btn btn-small", href: r.url, rel: "noopener" }, `Descargar v${r.version}`));
    else card.append(el("a", { class: "btn btn-small", href: r.pageUrl, rel: "noopener" }, "Ver en GitHub"));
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
    if (counter) counter.textContent = `Paso ${Math.max(idx + 1, 0)}`;
  };
  // Cheap enough (a handful of rects) to run on every scroll; writes only transform and a class.
  addEventListener("scroll", update, { passive: true });
  addEventListener("resize", update);
  update();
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
initReveal(document, { reducedMotion: reduced });
window.__revealReady = true;
initTutorialProgress();
initNavHighlight();

loadReleases().then(({ state, releases }) => {
  renderLatest(state, releases);
  renderVersions(state, releases);
});
