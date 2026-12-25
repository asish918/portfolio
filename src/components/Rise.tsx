import { type CSSProperties, Fragment } from "react";

/** Heading text whose words rise into place, one after another, when scrolled to. */
export function Rise({ children, from = 0 }: { children: string; from?: number }) {
  return children.split(" ").map((word, i) => (
    <Fragment key={i}>
      {i > 0 && " "}
      <span className="rise" data-reveal style={{ "--w": from + i } as CSSProperties}>
        <span>{word}</span>
      </span>
    </Fragment>
  ));
}
