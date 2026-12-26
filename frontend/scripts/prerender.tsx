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
  const courier = carriers.find((c) => c.path === path);
  const guidePage = guides.find((g) => g.path === path);
  const guideId =
    path === "/" ? "home" : courier?.id || guidePage?.path.slice(1);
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
        { "@type": "ListItem", position: 2, name: page.title, item: url },
      ],
    });
  if (guides.some((g) => g.path === path))
    data.push({
      "@type": "Article",
      headline: page.title,
      url,
      mainEntityOfPage: url,
      author: { "@type": "Organization", name: "PakTrack", url: site },
      datePublished: "2026-12-25",
      dateModified: "2026-12-26",
    });
  const plain = (text: string) =>
    text
      .replaceAll("<!-- -->", "")
      .replaceAll("&#x27;", "'")
      .replaceAll("&quot;", '"')
      .replaceAll("&amp;", "&");
  const questions = [
    ...html.matchAll(
      /<details><summary>(.*?)<\/summary><p>(.*?)<\/p><\/details>/g,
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
fs.writeFileSync(
  "dist/sitemap.xml",
  '<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">' +
    pages
      .map(
        (p) =>
          "<url><loc>" +
          site +
          p.path +
          "</loc><lastmod>2026-12-26</lastmod></url>",
      )
      .join("") +
    "</urlset>",
);
fs.writeFileSync(
  "dist/robots.txt",
  "User-agent: *\nAllow: /\nDisallow: /api/\nSitemap: " +
    site +
    "/sitemap.xml\n",
);
fs.writeFileSync(
  "dist/_redirects",
  Object.entries(redirects)
    .map(([a, b]) => a + " " + b + " 301")
    .join("\n"),
);
