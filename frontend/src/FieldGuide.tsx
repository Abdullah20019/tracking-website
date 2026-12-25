import React from "react";

// Production hydrates only the text already served on this route.
export const GuideText = React.createContext("");
export function readGuide() {
  return Array.from(
    document.querySelectorAll("#field-guide > article > *"),
    (node) =>
      (node.tagName === "H2" ? "## " : node.tagName === "H3" ? "### " : "") +
      node.textContent,
  ).join("\n");
}
export function FieldGuide({ name }: { name: string }) {
  const blocks = React.useContext(GuideText).split("\n").filter(Boolean);
  return (
    <div id="field-guide">
      <nav aria-label={name + " guide contents"}>
        <strong>In this guide</strong>
        {blocks.map((line, i) =>
          line.startsWith("## ") ? (
            <a key={i} href={"#topic-" + i}>
              {line.slice(3)}
            </a>
          ) : null,
        )}
      </nav>
      <article>
        {blocks.map((line, i) =>
          line.startsWith("## ") ? (
            <h2 key={i} id={"topic-" + i}>
              {line.slice(3)}
            </h2>
          ) : line.startsWith("### ") ? (
            <h3 key={i}>{line.slice(4)}</h3>
          ) : (
            <p key={i}>{line}</p>
          ),
        )}
      </article>
      <a href="#track">Back to {name} tracking ↑</a>
    </div>
  );
}
