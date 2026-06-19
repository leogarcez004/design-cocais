import * as React from "react";

/**
 * Base surface card — white, 16px radius, layered soft shadow.
 */
export interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Apply default fluid padding. Set false for flush media cards. @default true */
  pad?: boolean;
  /** Lift on hover (pointer) / press on touch. @default false */
  hover?: boolean;
  children?: React.ReactNode;
}

export function Card(props: CardProps): JSX.Element;
