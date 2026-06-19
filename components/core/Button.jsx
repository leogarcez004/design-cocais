import React from "react";

let injected = false;
function useStyles() {
  if (injected || typeof document === "undefined") return;
  injected = true;
  const css = `
.cds-btn{display:inline-flex;align-items:center;justify-content:center;gap:9px;min-height:48px;
  padding:0 22px;border-radius:12px;font-family:var(--font-ui);font-weight:600;font-size:14px;
  letter-spacing:-0.01em;cursor:pointer;border:1px solid transparent;text-decoration:none;
  white-space:nowrap;transition:transform .18s var(--ease),background .18s var(--ease),
  box-shadow .18s var(--ease),border-color .18s var(--ease),color .18s var(--ease);}
@media (hover:hover) and (pointer:fine){.cds-btn:hover{transform:translateY(-1px);}}
.cds-btn:active{transform:scale(.97);}
.cds-btn:disabled{opacity:.6;cursor:not-allowed;transform:none;}
.cds-btn--sm{min-height:44px;padding:0 16px;font-size:13px;}
.cds-btn--block{width:100%;}
.cds-btn--wa{background:var(--wa);color:#fff;box-shadow:0 10px 24px -12px rgba(37,211,102,.6);}
.cds-btn--wa:hover{background:#1ebd5a;}
.cds-btn--primary{background:var(--ink);color:#fff;box-shadow:var(--sh-cta);}
.cds-btn--primary:hover{background:var(--primary);}
.cds-btn--cyan{background:var(--accent);color:var(--ink);}
.cds-btn--cyan:hover{background:#6fe9ff;}
.cds-btn--ghost{background:transparent;color:var(--ink);border-color:var(--rule);}
.cds-btn--ghost:hover{border-color:rgba(0,41,56,.4);}
.cds-btn--ghost-dark{background:transparent;color:#fff;border-color:rgba(255,255,255,.35);}
.cds-btn--ghost-dark:hover{background:rgba(255,255,255,.08);border-color:#fff;}`;
  const el = document.createElement("style");
  el.setAttribute("data-cds", "button");
  el.textContent = css;
  document.head.appendChild(el);
}

/**
 * Cocais brand button. The WhatsApp green variant is the primary conversion CTA
 * across the brand; navy "primary" is the editorial CTA; "cyan" is the bright
 * accent action; ghost variants sit on light/dark surfaces.
 */
export function Button({
  variant = "primary",
  size = "md",
  block = false,
  as,
  children,
  className = "",
  ...rest
}) {
  useStyles();
  const Tag = as || (rest.href ? "a" : "button");
  const cls = [
    "cds-btn",
    `cds-btn--${variant}`,
    size === "sm" ? "cds-btn--sm" : "",
    block ? "cds-btn--block" : "",
    className,
  ]
    .filter(Boolean)
    .join(" ");
  return (
    <Tag className={cls} {...rest}>
      {children}
    </Tag>
  );
}
