import * as React from "react";

export type ButtonVariant = "wa" | "primary" | "cyan" | "ghost" | "ghost-dark";
export type ButtonSize = "md" | "sm";

/**
 * Cocais brand button — the conversion CTA system.
 */
export interface ButtonProps extends React.HTMLAttributes<HTMLElement> {
  /** Visual style. `wa` (WhatsApp green) is the main conversion CTA. @default "primary" */
  variant?: ButtonVariant;
  /** @default "md" */
  size?: ButtonSize;
  /** Full-width. @default false */
  block?: boolean;
  /** Render as a link by passing href, or override the tag. */
  href?: string;
  as?: keyof JSX.IntrinsicElements;
  children?: React.ReactNode;
}

export function Button(props: ButtonProps): JSX.Element;
