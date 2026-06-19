import React from "react";
import { Card } from "./Card.jsx";

let injected = false;
function useStyles() {
  if (injected || typeof document === "undefined") return;
  injected = true;
  const css = `
@keyframes cds-prod-float{0%,100%{transform:translateY(0);}50%{transform:translateY(-10px);}}
.cds-prod{display:flex;flex-direction:column;min-height:clamp(300px,74vw,380px);
  padding:clamp(18px,4.5vw,28px) clamp(14px,3.5vw,24px);min-width:0;}
.cds-prod__idx{font-family:var(--font-mono);font-size:11px;font-weight:500;letter-spacing:0.14em;
  text-transform:uppercase;color:var(--muted);margin-bottom:16px;}
.cds-prod__imgbox{height:clamp(140px,40vw,200px);display:flex;align-items:flex-end;
  justify-content:center;overflow:hidden;}
.cds-prod__img{width:100%;height:100%;object-fit:contain;object-position:center bottom;
  display:block;transform-origin:center bottom;animation:cds-prod-float 3.6s ease-in-out infinite;}
.cds-prod__name{font-family:var(--font-display);font-weight:700;font-size:22px;letter-spacing:-0.02em;margin:0;}
.cds-prod__size{font-family:var(--font-mono);font-size:11px;font-weight:500;letter-spacing:0.14em;
  text-transform:uppercase;color:var(--secondary);}
.cds-prod__desc{font-family:var(--font-sans);font-size:13px;line-height:1.65;color:var(--muted);
  margin-top:8px;text-wrap:pretty;}
@media (prefers-reduced-motion:reduce){.cds-prod__img{animation:none;}}`;
  const el = document.createElement("style");
  el.setAttribute("data-cds", "productcard");
  el.textContent = css;
  document.head.appendChild(el);
}

/**
 * Product / SKU card — floating bottle render, index, name + size, copy.
 * Mirrors the home product grid (4 formats, one water).
 */
export function ProductCard({ idx, nome, tamanho, descricao, img, floatDelay = 0, className = "", ...rest }) {
  useStyles();
  return (
    <Card hover pad={false} className={["cds-prod", className].filter(Boolean).join(" ")} {...rest}>
      {idx && <div className="cds-prod__idx">{idx}</div>}
      <div className="cds-prod__imgbox">
        <img src={img} alt={nome} className="cds-prod__img" loading="lazy" decoding="async" style={{ animationDelay: `${floatDelay}s` }} />
      </div>
      <div style={{ marginTop: 20 }}>
        <div style={{ display: "flex", alignItems: "baseline", gap: 10 }}>
          <h3 className="cds-prod__name">{nome}</h3>
          {tamanho && <span className="cds-prod__size">{tamanho}</span>}
        </div>
        {descricao && <p className="cds-prod__desc">{descricao}</p>}
      </div>
    </Card>
  );
}
