import React from "react";

let injected = false;
function useStyles() {
  if (injected || typeof document === "undefined") return;
  injected = true;
  const css = `
.cds-eyebrow{display:inline-flex;align-items:center;gap:8px;font-family:var(--font-mono);
  font-size:11px;font-weight:500;letter-spacing:0.14em;text-transform:uppercase;color:var(--primary);}
.cds-eyebrow--dark{color:var(--accent);}
.cds-eyebrow--muted{color:var(--muted);}
.cds-eyebrow__tick{color:var(--secondary);}`;
  const el = document.createElement("style");
  el.setAttribute("data-cds", "eyebrow");
  el.textContent = css;
  document.head.appendChild(el);
}

/**
 * Monospace uppercase eyebrow / kicker. The site favors a `//// ` tick prefix on
 * section eyebrows. Use sparingly — not on every section (anti-slop rule).
 */
export function Eyebrow({ tone = "primary", tick = false, children, className = "", ...rest }) {
  useStyles();
  const cls = ["cds-eyebrow", tone === "dark" ? "cds-eyebrow--dark" : tone === "muted" ? "cds-eyebrow--muted" : "", className]
    .filter(Boolean)
    .join(" ");
  return (
    <span className={cls} {...rest}>
      {tick && <span className="cds-eyebrow__tick">////</span>}
      {children}
    </span>
  );
}
