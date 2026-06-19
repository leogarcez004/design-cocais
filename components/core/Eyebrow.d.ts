import * as React from "react";

/**
 * Monospace uppercase eyebrow / section kicker (JetBrains Mono, 0.14em tracking).
 */
export interface EyebrowProps extends React.HTMLAttributes<HTMLSpanElement> {
  /** `primary` (blue), `dark` (cyan, for dark surfaces), `muted`. @default "primary" */
  tone?: "primary" | "dark" | "muted";
  /** Show the `////` tick prefix used on the site's section eyebrows. @default false */
  tick?: boolean;
  children?: React.ReactNode;
}

export function Eyebrow(props: EyebrowProps): JSX.Element;
