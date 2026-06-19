import React from "react";

let injected = false;
function useStyles() {
  if (injected || typeof document === "undefined") return;
  injected = true;
  const css = `
.cds-marquee{overflow:hidden;padding:14px 0;}
.cds-marquee__track{display:flex;width:max-content;animation:cds-marquee 46s linear infinite;}
.cds-marquee--rev .cds-marquee__track{animation-direction:reverse;}
@keyframes cds-marquee{to{transform:translateX(-50%);}}
.cds-mq-seg{display:inline-flex;align-items:center;flex-shrink:0;}
.cds-mq-item{font-family:var(--font-mono);font-size:12px;font-weight:500;text-transform:uppercase;
  letter-spacing:0.14em;white-space:nowrap;padding:0 26px;display:inline-flex;align-items:center;gap:26px;}
@media (prefers-reduced-motion:reduce){.cds-marquee__track{animation:none;}}`;
  const el = document.createElement("style");
  el.setAttribute("data-cds", "marquee");
  el.textContent = css;
  document.head.appendChild(el);
}

const palettes = {
  ink: { bg: "var(--ink)", color: "var(--cyan-pale)", diamond: "var(--accent)" },
  cyan: { bg: "var(--sky-light)", color: "var(--primary)", diamond: "var(--secondary)" },
};

/**
 * Looping seal marquee — the brand's "água 100% natural · sem adição de sais …"
 * ticker. Two palettes: `ink` (navy band) and `cyan` (sky band, usually reversed).
 */
export function Marquee({ items = [], variant = "ink", reverse = false, className = "", ...rest }) {
  useStyles();
  const p = palettes[variant] || palettes.ink;
  const seg = (
    <span className="cds-mq-seg">
      <span className="cds-mq-item">
        {items.map((it, i) => (
          <span key={i} style={{ display: "inline-flex", alignItems: "center", gap: 26 }}>
            {it}
            <span style={{ color: p.diamond }}>◆</span>
          </span>
        ))}
      </span>
    </span>
  );
  return (
    <div
      className={["cds-marquee", reverse ? "cds-marquee--rev" : "", className].filter(Boolean).join(" ")}
      style={{ background: p.bg, color: p.color }}
      aria-hidden="true"
      {...rest}
    >
      <div className="cds-marquee__track">
        {seg}
        {seg}
      </div>
    </div>
  );
}
