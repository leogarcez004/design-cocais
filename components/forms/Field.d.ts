import * as React from "react";

/**
 * Labelled form field — mono uppercase label + rounded control with cyan focus ring.
 */
export interface FieldProps extends React.InputHTMLAttributes<HTMLElement> {
  /** Uppercase mono label. */
  label?: string;
  /** Control element. @default "input" */
  as?: "input" | "textarea" | "select";
  /** Mono hint under the control. */
  hint?: string;
  /** Error message (replaces hint, red). */
  error?: string;
  /** Options for `as="select"` — strings or {value,label}. */
  options?: Array<string | { value: string; label: string }>;
  children?: React.ReactNode;
}

export function Field(props: FieldProps): JSX.Element;
