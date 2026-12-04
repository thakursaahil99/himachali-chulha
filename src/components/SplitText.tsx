import { Fragment, type ElementType } from "react";

type Line = { text: string; em?: boolean };

/**
 * Splits heading lines into masked words that slide up one after another.
 *  mode="load" → plays immediately with CSS (used in the hero so LCP isn't
 *               blocked on JavaScript)
 *  mode="view" → plays when scrolled into view (via <RevealObserver/>)
 * Screen readers get the plain sentence via aria-label.
 */
export function SplitText({
  as: Tag = "h2",
  lines,
  mode = "view",
  className = "",
  id,
}: {
  as?: ElementType;
  lines: Line[];
  mode?: "load" | "view";
  className?: string;
  id?: string;
}) {
  let i = 0;
  const label = lines.map((l) => l.text).join(" ");
  return (
    <Tag
      id={id}
      className={`split split--${mode} ${className}`}
      aria-label={label}
      {...(mode === "view" ? { "data-split": "" } : {})}
    >
      {lines.map((line, li) => {
        const words = line.text.split(" ").map((word, wi) => (
          <Fragment key={wi}>
            <span className="w" aria-hidden="true">
              <span style={{ ["--i" as string]: i++ }}>{word}</span>
            </span>
            {wi < line.text.split(" ").length - 1 ? " " : null}
          </Fragment>
        ));
        return (
          <Fragment key={li}>
            {line.em ? <em>{words}</em> : words}
            {li < lines.length - 1 ? <br /> : null}
          </Fragment>
        );
      })}
    </Tag>
  );
}
