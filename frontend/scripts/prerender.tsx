import { guideFile, modified, published } from "../src/updates";
import { GuideText } from "../src/FieldGuide";
import React from "react";
import { renderToString } from "react-dom/server";
import fs from "node:fs";
import { loadEnv } from "vite";
import App from "../src/App";
import { site, redirects, carriers } from "../src/data";
import { pages, missing, widget } from "../src/pages";
import { guides } from "../src/guides";
const template = fs.readFileSync("dist/index.html", "utf8");
const esc = (v: string) =>
  v.replaceAll("&", "&amp;").replaceAll('"', "&quot;").replaceAll("<", "&lt;");
const verify = loadEnv(
  "production",
  process.cwd(),
).VITE_GOOGLE_SITE_VERIFICATION;
for (const page of [...pages, missing, widget]) {
  const { path, summary } = page;
  const url = site + path;
  const title = page.title + " | PakTrack";
  const guideId = guideFile(path);
  const guide = guideId
    ? fs.readFileSync("content/" + guideId + ".txt", "utf8")
    : "";
  const html = renderToString(
    <GuideText.Provider value={guide}>
      <App page={page} />
    </GuideText.Provider>,
  );
  const data: any[] = [
    {
      "@type": "Organization",
      name: "PakTrack",
      url: site,
      logo: site + "/paktrack.webp",
    },
    { "@type": "WebSite", name: "PakTrack", url: site },
    { "@type": "WebPage", name: page.title, url, description: summary },
  ];
  if (path !== "/")
    data.push({
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: site + "/" },
        ...(guides.some((g) => g.path === path)
          ? [
              {
                "@type": "ListItem",
                position: 2,
                name: "Guides",
                item: site + "/blog",
              },
            ]
          : []),
        {
          "@type": "ListItem",
          position: guides.some((g) => g.path === path) ? 3 : 2,
          name: page.title,
          item: url,
        },
      ],
    });
  if (guides.some((g) => g.path === path))
    data.push({
      "@type": "Article",
      headline: page.title,
      url,
      mainEntityOfPage: url,
      author: { "@type": "Organization", name: "PakTrack", url: site },
      datePublished: published(path),
      dateModified: modified(path),
      publisher: { "@type": "Organization", name: "PakTrack", url: site },
    });
  const plain = (text: string) =>
    text
      .replaceAll("<!-- -->", "")
      .replaceAll("&#x27;", "'")
      .replaceAll("&quot;", '"')
      .replaceAll("&amp;", "&");
  const questions = [
    ...html.matchAll(
      /<details data-faq="true"><summary>(.*?)<\/summary><p>(.*?)<\/p><\/details>/g,
    ),
  ].map(([, q, a]) => ({
    "@type": "Question",
    name: plain(q),
    acceptedAnswer: { "@type": "Answer", text: plain(a) },
  }));
  if (questions.length)
    data.push({ "@type": "FAQPage", mainEntity: questions });
  const head =
    "<title>" +
    esc(title) +
    '</title><meta name="description" content="' +
    esc(summary) +
    '"/>' +
    (pages.includes(page)
      ? '<link rel="canonical" href="' + url + '"/>'
      : '<meta name="robots" content="noindex"/>') +
    (verify && path === "/"
      ? '<meta name="google-site-verification" content="' + esc(verify) + '"/>'
      : "") +
    Object.entries({
      title,
      description: summary,
      url,
      image: site + "/social.png",
      type: guides.some((g) => g.path === path) ? "article" : "website",
    })
      .map(
        ([k, v]) => '<meta property="og:' + k + '" content="' + esc(v) + '"/>',
      )
      .join("") +
    '<meta name="twitter:card" content="summary_large_image"/><script type="application/ld+json">' +
    JSON.stringify({
      "@context": "https://schema.org",
      "@graph": data,
    }).replaceAll("<", "\\u003c") +
    "</script>";
  fs.writeFileSync(
    "dist/" + (path === "/" ? "index" : path.slice(1)) + ".html",
    template
      .replace(
        '<div id="root"></div>',
        () => '<div id="root">' + html + "</div>",
      )
      .replace("</head>", () => head + "</head>"),
  );
}
const sitemapXml =
  '<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">' +
    pages
      .map(
        (p) =>
          "<url><loc>" +
          site +
          p.path +
          "</loc><lastmod>" +
          modified(p.path) +
          "</lastmod></url>",
      )
      .join("") +
    "</urlset>";
fs.writeFileSync("dist/sitemap.xml", sitemapXml);
fs.writeFileSync("dist/sitemap2.xml", sitemapXml);
fs.writeFileSync(
  "dist/robots.txt",
  "User-agent: *\nAllow: /\nDisallow: /api/\nSitemap: " +
    site +
    "/sitemap.xml\nSitemap: " + site + "/sitemap2.xml\n",
);
fs.writeFileSync(
  "dist/_redirects",
  Object.entries(redirects)
    .map(([a, b]) => a + " " + b + " 301")
    .join("\n"),
);
