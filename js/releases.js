// Pure logic of the download page: turns the GitHub releases API response into what the page shows.

export const REPO = "ChristianIvanDev/tarkov-squad-releases";
export const API_URL = `https://api.github.com/repos/${REPO}/releases`;
export const RELEASES_PAGE = `https://github.com/${REPO}/releases`;

/** The installer asset of a release: prefers `*-setup.exe`, falls back to any `.exe`. */
export function pickInstaller(release) {
  const exes = (release.assets ?? []).filter((a) => /\.exe$/i.test(a.name ?? "") && a.browser_download_url);
  return exes.find((a) => /setup/i.test(a.name)) ?? exes[0] ?? null;
}

/** Published (non draft, non prerelease) releases, newest first, with only what the page needs. */
export function normalizeReleases(list) {
  if (!Array.isArray(list)) return [];
  return list
    .filter((r) => r && !r.draft && !r.prerelease)
    .map((r) => {
      const asset = pickInstaller(r);
      return {
        version: String(r.tag_name ?? r.name ?? "").replace(/^v/i, ""),
        date: r.published_at ?? r.created_at ?? null,
        notes: (r.body ?? "").trim(),
        url: asset ? asset.browser_download_url : null,
        sizeBytes: asset?.size ?? null,
        pageUrl: r.html_url ?? RELEASES_PAGE,
      };
    })
    .filter((r) => r.version)
    .sort((a, b) => Date.parse(b.date ?? "") - Date.parse(a.date ?? "") || 0);
}

/** `"loading" | "ready" | "empty" | "ratelimit" | "error"` from a fetch outcome. */
export function classifyResponse(status, remaining, releases) {
  if (status === 403 || status === 429 || (status >= 400 && remaining === "0")) return "ratelimit";
  if (status < 200 || status >= 300) return "error";
  return releases.length ? "ready" : "empty";
}

export function formatDate(iso, locale = "es-ES") {
  const t = Date.parse(iso ?? "");
  if (Number.isNaN(t)) return "";
  return new Date(t).toLocaleDateString(locale, { year: "numeric", month: "long", day: "numeric", timeZone: "UTC" });
}

export function formatSize(bytes) {
  if (!bytes || bytes <= 0) return "";
  return `${(bytes / 1024 / 1024).toFixed(1).replace(".", ",")} MB`;
}

/** Loads and classifies; `fetchImpl` is injectable. Never throws. */
export async function loadReleases(fetchImpl = globalThis.fetch) {
  try {
    const res = await fetchImpl(API_URL, { headers: { Accept: "application/vnd.github+json" } });
    const remaining = res.headers?.get?.("x-ratelimit-remaining") ?? null;
    if (!res.ok) return { state: classifyResponse(res.status, remaining, []), releases: [] };
    const releases = normalizeReleases(await res.json());
    return { state: classifyResponse(res.status, remaining, releases), releases };
  } catch {
    return { state: "error", releases: [] };
  }
}
