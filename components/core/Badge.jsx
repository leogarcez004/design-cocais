import React from "react";

let injected = false;
function useStyles() {
  if (injected || typeof document === "undefined") return;
  injected = true;
  const css = `
.cds-badge{display:inline-flex;align-items:center;gap:6px;font-family:var(--font-mono);
  font-size:11px;font-weight:600;letter-spacing:0.08em;text-transform:uppercase;
  padding:5px 11px;border-radius:999px;line-height:1;}
.cds-badge--cyan{background:var(--cyan-pale);color:var(--primary);}
.cds-badge--mint{background:var(--brand-cyan-pale);color:#0a5e52;}
.cds-badge--solid{background:var(--primary);color:#fff;}
.cds-badge--ink{background:var(--ink);color:var(--accent);}
.cds-badge--outline{background:transparent;color:var(--primary);box-shadow:inset 0 0 0 1px var(--rule);}
.cds-badge--dark{background:rgba(255,255,255,.12);color:#fff;}
.cds-badge__dot{width:6px;height:6px;border-radius:50%;background:currentColor;}`;
  const el = document.createElement("style");
  el.setAttribute("data-cds", "badge");
  el.textContent = css;
  document.head.appendChild(el);
}

/**
 * Small pill badge / tag for seals, SKU sizes and category labels.
 */
export function Badge({ tone = "cyan", dot = false, children, className = "", ...rest }) {
  useStyles();
  const cls = ["cds-badge", `cds-badge--${tone}`, className].filter(Boolean).join(" ");
  return (
    <span className={cls} {...rest}>
      {dot && <span className="cds-badge__dot" />}
      {children}
    </span>
  );
}
