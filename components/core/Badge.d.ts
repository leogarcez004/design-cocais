import * as React from "react";

/**
 * Pill badge / tag — seals, SKU sizes, category labels (JetBrains Mono caps).
 */
export interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  /** @default "cyan" */
  tone?: "cyan" | "mint" | "solid" | "ink" | "outline" | "dark";
  /** Leading status dot. @default false */
  dot?: boolean;
  children?: React.ReactNode;
}

export function Badge(props: BadgeProps): JSX.Element;
