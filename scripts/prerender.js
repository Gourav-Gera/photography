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

const template = await readFile(path.join(dist, "index.html"), "utf8");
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
