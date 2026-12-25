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
const tree = <App page={page} />;
if (root.hasChildNodes()) hydrateRoot(root, tree);
else createRoot(root).render(tree);
