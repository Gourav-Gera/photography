// Last step of `npm run build`: writes a real HTML file for every page, so
// search engines and WhatsApp/Instagram previews see content without running
// JavaScript, and direct links to service pages work.
import { mkdir, readFile, rm, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const dist = path.join(root, "dist");
const ssrDir = path.join(root, "dist-ssr");

const { headTags, notFoundSeo, pages, render, site } = await import(
  pathToFileURL(path.join(ssrDir, "entry-server.js")).href
);

// The stylesheet is small, so it goes inside each page: the browser can draw the
// page without waiting for a second file. The two fonts used at the top of every
// page are preloaded for the same reason.
const inlineStyles = async (html) => {
  const link = html.match(/<link rel="stylesheet"[^>]*href="(\/assets\/[^"]+\.css)"[^>]*>/);
  if (!link) throw new Error("index.html has no stylesheet to inline");
  const css = await readFile(path.join(dist, link[1]), "utf8");
  const preloads = ["outfit-latin-wght-normal", "cormorant-garamond-latin-300-normal"].map((name) => {
    const font = css.match(new RegExp(`/assets/${name}-[\\w-]+\\.woff2`));
    if (!font) throw new Error(`Font ${name} is missing from the stylesheet`);
    return `<link rel="preload" as="font" type="font/woff2" href="${font[0]}" crossorigin />`;
  });
  return html.replace(link[0], () => `${preloads.join("\n    ")}\n    <style>${css}</style>`);
};

// The pages are readable without JavaScript, so it is fetched once the first
// screen has loaded instead of competing with the main photo on slow phones.
// Two animation frames after "load", that screen has been painted.
// A button tapped before that starts the script at once, and the tap is repeated
// when React is ready ("app-ready" comes from src/App.jsx). Links work without it.
const earlyScript = (src) => `(() => {
  let loading, tapped;
  const onTap = (e) => {
    const button = e.target.closest("button");
    if (!button) return;
    e.preventDefault();
    e.stopPropagation();
    tapped = button;
    start();
  };
  const stop = () => document.removeEventListener("click", onTap, true);
  const start = () => (loading ??= import("${src}").catch(stop));
  document.addEventListener("click", onTap, true);
  addEventListener("app-ready", () => {
    stop();
    if (tapped?.isConnected) tapped.click();
  }, { once: true });
  addEventListener("load", () => requestAnimationFrame(() => requestAnimationFrame(start)));
})()`;

const deferScript = (html) => {
  const tag = html.match(/<script type="module"[^>]*src="(\/assets\/[^"]+\.js)"[^>]*><\/script>/);
  if (!tag) throw new Error("index.html has no script to defer");
  return html.replace(tag[0], () => `<script>${earlyScript(tag[1])}</script>`);
};

const template = deferScript(
  await inlineStyles(await readFile(path.join(dist, "index.html"), "utf8"))
);
const headSlot = /<!--seo-->[\s\S]*?<!--\/seo-->/;
const rootSlot = '<div id="root"></div>';

if (!headSlot.test(template) || !template.includes(rootSlot)) {
  throw new Error("index.html is missing the seo or root placeholder");
}

// Replacement functions keep "$" in the content from being treated as a pattern.
const buildPage = (seo, url) => {
  const body = render(url);
  const h1Count = (body.match(/<h1[\s>]/g) ?? []).length;
  if (h1Count !== 1) {
    throw new Error(`${url} has ${h1Count} h1 tags, expected exactly 1`);
  }
  return template
    .replace(headSlot, () => headTags(seo))
    .replace(rootSlot, () => `<div id="root">${body}</div>`);
};

for (const seo of pages) {
  const dir = path.join(dist, seo.path);
  await mkdir(dir, { recursive: true });
  await writeFile(path.join(dir, "index.html"), buildPage(seo, seo.path));
}

await writeFile(path.join(dist, "404.html"), buildPage(notFoundSeo, "/404"));

const urls = pages.map((p) => {
  const images = p.images
    .map((src) => `<image:image><image:loc>${src}</image:loc></image:image>`)
    .join("");
  return `  <url><loc>${site.url}${p.path}</loc>${images}</url>`;
});
await writeFile(
  path.join(dist, "sitemap.xml"),
  `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">
${urls.join("\n")}
</urlset>
`
);

await rm(ssrDir, { recursive: true, force: true });
console.log(`Prerendered ${pages.length} pages, 404.html and sitemap.xml`);
