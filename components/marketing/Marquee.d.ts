import * as React from "react";

/**
 * Looping seal marquee — the brand's claim ticker (◆-separated, mono caps).
 */
export interface MarqueeProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Phrases to scroll, e.g. ["água 100% natural", "sem adição de sais", …]. */
  items: string[];
  /** `ink` (navy band) or `cyan` (sky band). @default "ink" */
  variant?: "ink" | "cyan";
  /** Reverse scroll direction. @default false */
  reverse?: boolean;
}

export function Marquee(props: MarqueeProps): JSX.Element;
