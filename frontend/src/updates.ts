import { guides } from "./guides";
import { additions } from "./topics";
import { carriers } from "./data";
export const newPage = (path: string) => additions.find((g) => g.path === path);
export const guideFile = (path: string) =>
  path === "/"
    ? "home"
    : guides.some((g) => g.path === path)
      ? path.slice(1)
      : carriers.find((c) => c.path === path)?.id;
export const published = (path: string) =>
  newPage(path) ? "2026-12-27" : "2026-12-25";
export const modified = (path: string) =>
  [
    "/terms-and-conditions",
    "/cookie-policy",
    "/privacy-policy",
    "/disclaimer",
  ].includes(path)
    ? "2026-12-25"
    : "2026-12-27";
