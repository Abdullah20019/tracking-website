import { GuideText, readGuide } from "./FieldGuide";
import { carriers } from "./data";
import React from "react";
import { createRoot, hydrateRoot } from "react-dom/client";
import App from "./App";
import { pages, widget, missing } from "./pages";
import "./index.css";
const root = document.getElementById("root")!;
const page =
  [...pages, widget].find(
    (p) =>
      p.path === location.pathname.replace(/\/$/, "") ||
      (p.path === "/" && location.pathname === "/"),
  ) || missing;
async function mount() {
  let guide = readGuide();
  if (import.meta.env.DEV) {
    const files = import.meta.glob<string>("../content/*.txt", {
      query: "?raw",
      import: "default",
    });
    const id =
      page.path === "/"
        ? "home"
        : carriers.find((c) => c.path === page.path)?.id;
    if (id) guide = await files["../content/" + id + ".txt"]();
  }
  const tree = (
    <GuideText.Provider value={guide}>
      <App page={page} />
    </GuideText.Provider>
  );
  if (root.hasChildNodes()) hydrateRoot(root, tree);
  else createRoot(root).render(tree);
}
void mount();
