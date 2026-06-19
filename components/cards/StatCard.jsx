import React from "react";
import { Card } from "./Card.jsx";

/**
 * KPI / proof stat card — big Neulis number, uppercase label, mono note.
 * Used in the home "vitals" band (pH 5,25 · ZERO sais · 100% envase · +30 anos).
 */
export function StatCard({ value, label, note, className = "", ...rest }) {
  return (
    <Card hover className={className} {...rest}>
      <div
        style={{
          fontFamily: "var(--font-display)",
          fontWeight: 700,
          fontSize: "clamp(38px,11vw,60px)",
          lineHeight: 1,
          letterSpacing: "-0.04em",
          color: "var(--primary)",
          textTransform: "uppercase",
        }}
      >
        {value}
      </div>
      <div
        style={{
          fontFamily: "var(--font-sans)",
          fontWeight: 900,
          fontSize: "clamp(13px,3.6vw,15px)",
          color: "oklch(0.22 0.01 260)",
          marginTop: 14,
          textTransform: "uppercase",
        }}
      >
        {label}
      </div>
      {note && (
        <div
          style={{
            fontSize: 12,
            marginTop: 4,
            fontFamily: "var(--font-mono)",
            color: "#146782",
            textTransform: "uppercase",
            fontWeight: 600,
          }}
        >
          {note}
        </div>
      )}
    </Card>
  );
}
