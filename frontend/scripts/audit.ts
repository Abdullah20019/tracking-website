import assert from "node:assert/strict";
import fs from "node:fs";
import { pages } from "../src/pages";
import { carriers, site, redirects } from "../src/data";
import { guides } from "../src/guides";
const map = fs.readFileSync("dist/sitemap.xml", "utf8");
const paths = new Set(pages.map((x) => x.path));
assert.equal(paths.size, pages.length);
assert.equal(new Set(pages.map((x) => x.title)).size, pages.length);
assert.equal(new Set(pages.map((x) => x.summary)).size, pages.length);
const dests = new Set<string>();
for (const { path } of pages) {
  const html = fs.readFileSync(
    "dist/" + (path === "/" ? "index" : path.slice(1)) + ".html",
    "utf8",
  );
  assert.equal(html.match(/<h1[ >]/g)?.length, 1, path);
  assert.equal(html.match(/rel="canonical"/g)?.length, 1, path);
  assert(html.includes('rel="canonical" href="' + site + path + '"'), path);
  assert(html.includes('<meta name="description" content="'));
  assert(!html.includes("paktrack.pk"));
  assert(map.includes("<loc>" + site + path + "</loc>"));
  const data = JSON.parse(
    html.match(/application\/ld\+json">(.+?)<\/script>/)![1],
  );
  if (
    path === "/" ||
    carriers.some((c) => c.path === path) ||
    guides.some((g) => g.path === path)
  ) {
    const article = html
      .split("<main>")[1]
      .split("</main>")[0]
      .replace(/<(nav|form)\b[^>]*>[\s\S]*?<\/\1>/g, " ")
      .replace(/<section id="couriers">[\s\S]*?<\/section>/g, " ")
      .replace(/<[^>]*>|&(?:amp|quot|#x27);/g, " ");
    const count =
      article.match(/[\p{L}\p{N}]+(?:[’'-][\p{L}\p{N}]+)*/gu)?.length ?? 0;
    console.log(path, count, "words");
    const isGuide = guides.some((g) => g.path === path);
    assert(
      count >= 2000 && count <= (isGuide ? 2900 : 2500),
      path + " outside editorial word range",
    );
    assert(html.includes('id="field-guide"'));
    assert(html.includes("/paktrack.webp"));
    if (!isGuide) {
      const faq = data["@graph"].find(
        (x: Record<string, string>) => x["@type"] === "FAQPage",
      );
      assert.equal(
        faq.mainEntity.length,
        html.match(/<details>/g)?.length,
        path,
      );
    }
    for (const [, fragment] of html.matchAll(/href="#([^"]+)"/g))
      assert(html.includes('id="' + fragment + '"'), path + "#" + fragment);
  }
  for (const [, link] of html.matchAll(/(?:href|src)="(\/[^"#]*)/g)) {
    assert(
      paths.has(link) || fs.existsSync("dist" + link),
      path + " -> " + link,
    );
    dests.add(link);
  }
}
for (const path of paths) assert(dests.has(path), "Orphan: " + path);
for (const [from, to] of Object.entries(redirects)) {
  assert(!paths.has(from) && paths.has(to));
  assert(
    fs
      .readFileSync("dist/_redirects", "utf8")
      .includes(from + " " + to + " 301"),
  );
}
assert(!map.includes("/widget<") && !map.includes("/404<"));
assert(fs.readFileSync("dist/404.html", "utf8").includes("noindex"));
console.log(
  "Validated",
  paths.size,
  "indexable pages and",
  Object.keys(redirects).length,
  "redirects",
);
