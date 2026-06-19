import * as React from "react";

/**
 * KPI / proof stat card — big Neulis number, uppercase label, mono note.
 */
export interface StatCardProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Big value, e.g. "5,25", "ZERO", "100%", "+30". */
  value: string;
  /** Uppercase label, e.g. "pH na fonte". */
  label: string;
  /** Optional mono sub-note. */
  note?: string;
}

export function StatCard(props: StatCardProps): JSX.Element;
