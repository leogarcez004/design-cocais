import * as React from "react";

/**
 * White rounded contact bar from the social templates (WhatsApp + Instagram).
 */
export interface ContactBarProps extends React.HTMLAttributes<HTMLDivElement> {
  /** WhatsApp display number. @default "(98) 92003-3204" */
  phone?: string;
  /** Instagram handle, without the @. @default "aguamineralcocais" */
  instagram?: string;
  /** Optional Cocais logo image (use the navy logo on this white bar). */
  logoSrc?: string;
}

export function ContactBar(props: ContactBarProps): JSX.Element;
